/* Cart module for the Pet Food Store.
 *
 * Persists ONLY a { id: qty } map in localStorage under the key
 * "petstore.cart.v1". Product details (name, price, emoji) are joined
 * on demand from window.PetStore.products so the stored data stays small
 * and never goes stale.
 *
 * Exposed as window.PetStore.cart. Emits a "cart:changed" CustomEvent on
 * window whenever the cart mutates, and listens to the native "storage"
 * event so the header badge stays in sync across browser tabs.
 */
(function () {
  "use strict";

  window.PetStore = window.PetStore || {};

  var STORAGE_KEY = "petstore.cart.v1";

  /**
   * Read the raw { id: qty } map from localStorage.
   * Degrades gracefully to {} if the value is missing, corrupt, or the
   * wrong shape, so a bad stored value never breaks the site.
   * @returns {Object<string, number>}
   */
  function readRaw() {
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      // localStorage may be unavailable (e.g. file:// with strict settings).
      return {};
    }
    if (!raw) {
      return {};
    }
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return {};
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    // Sanitize: keep only entries with a positive integer quantity.
    var clean = {};
    Object.keys(parsed).forEach(function (id) {
      var qty = parseInt(parsed[id], 10);
      if (typeof id === "string" && id && isFinite(qty) && qty > 0) {
        clean[id] = qty;
      }
    });
    return clean;
  }

  /**
   * Write the { id: qty } map to localStorage and notify listeners.
   * @param {Object<string, number>} map
   */
  function writeRaw(map) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignore write failures; the in-page event still fires so the UI
      // reflects the intended change for this session.
    }
    emitChanged();
  }

  /** Dispatch the custom cart:changed event on window. */
  function emitChanged() {
    var event;
    try {
      event = new CustomEvent("cart:changed");
    } catch (e) {
      // Older engines: fall back to the legacy createEvent API.
      event = document.createEvent("Event");
      event.initEvent("cart:changed", false, false);
    }
    window.dispatchEvent(event);
  }

  /** Coerce a value to a positive integer quantity (minimum 1). */
  function normalizeQty(qty) {
    var n = parseInt(qty, 10);
    if (!isFinite(n) || n < 1) {
      return 1;
    }
    return n;
  }

  var cart = {
    /**
     * @returns {Object<string, number>} a copy of the { id: qty } map.
     */
    getCart: function () {
      return readRaw();
    },

    /**
     * Add qty units of a product. If it already exists, increments the
     * existing line rather than creating a duplicate.
     * @param {string} id
     * @param {number} [qty=1]
     */
    addItem: function (id, qty) {
      if (!id) {
        return;
      }
      var amount = normalizeQty(qty);
      var map = readRaw();
      map[id] = (map[id] || 0) + amount;
      writeRaw(map);
    },

    /**
     * Set the exact quantity for a line. A qty < 1 removes the line.
     * @param {string} id
     * @param {number} qty
     */
    setQty: function (id, qty) {
      if (!id) {
        return;
      }
      var map = readRaw();
      var n = parseInt(qty, 10);
      if (!isFinite(n) || n < 1) {
        delete map[id];
      } else {
        map[id] = n;
      }
      writeRaw(map);
    },

    /**
     * Remove a line entirely.
     * @param {string} id
     */
    removeItem: function (id) {
      var map = readRaw();
      if (Object.prototype.hasOwnProperty.call(map, id)) {
        delete map[id];
        writeRaw(map);
      }
    },

    /** Empty the cart and clear the stored value. */
    clear: function () {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // ignore
      }
      emitChanged();
    },

    /**
     * Total number of items (sum of quantities).
     * @returns {number}
     */
    getCount: function () {
      var map = readRaw();
      return Object.keys(map).reduce(function (sum, id) {
        return sum + map[id];
      }, 0);
    },

    /**
     * Join cart entries with product data. Unknown ids (e.g. products
     * that no longer exist) are silently dropped.
     * @returns {Array<{product: object, qty: number, lineTotalCents: number}>}
     */
    getItemsDetailed: function () {
      var map = readRaw();
      var items = [];
      Object.keys(map).forEach(function (id) {
        var product = window.PetStore.getProductById
          ? window.PetStore.getProductById(id)
          : undefined;
        if (!product) {
          return;
        }
        var qty = map[id];
        items.push({
          product: product,
          qty: qty,
          lineTotalCents: product.price * qty
        });
      });
      return items;
    },

    /**
     * Grand total in cents across all known items.
     * @returns {number}
     */
    getTotalCents: function () {
      return cart.getItemsDetailed().reduce(function (sum, item) {
        return sum + item.lineTotalCents;
      }, 0);
    }
  };

  window.PetStore.cart = cart;

  // Keep the UI in sync when another tab mutates the cart.
  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEY) {
      emitChanged();
    }
  });
})();
