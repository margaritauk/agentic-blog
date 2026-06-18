/* Shared UI helpers for the Pet Food Store.
 *
 * Provides money formatting, header/footer rendering, the live cart badge,
 * product-card construction, and toast notifications. Exposed on
 * window.PetStore.ui. All data-derived strings are written with
 * textContent (never innerHTML) to avoid injection.
 */
(function () {
  "use strict";

  window.PetStore = window.PetStore || {};

  var SPECIES_LABEL = { dog: "Dog", cat: "Cat" };
  var CATEGORY_LABEL = { dry: "Dry", wet: "Wet", treats: "Treats" };

  /**
   * Format integer cents as a currency string for display only.
   * @param {number} cents
   * @param {string} [currency="USD"]
   * @returns {string} e.g. "$42.99"
   */
  function formatMoney(cents, currency) {
    var amount = (cents || 0) / 100;
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency || "USD"
      }).format(amount);
    } catch (e) {
      return "$" + amount.toFixed(2);
    }
  }

  /** Human-readable species label. */
  function speciesLabel(species) {
    return SPECIES_LABEL[species] || species || "";
  }

  /** Human-readable category label. */
  function categoryLabel(category) {
    return CATEGORY_LABEL[category] || category || "";
  }

  /**
   * Create a simple DOM element with optional class and text.
   * @param {string} tag
   * @param {string} [className]
   * @param {string} [text]
   * @returns {HTMLElement}
   */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text != null) {
      node.textContent = text;
    }
    return node;
  }

  /**
   * Render the shared site header into any element with
   * [data-site-header]. Marks the current page's nav link as active.
   */
  function renderHeader() {
    var mount = document.querySelector("[data-site-header]");
    if (!mount) {
      return;
    }
    mount.textContent = "";

    var header = el("div", "site-header__inner");

    var brand = document.createElement("a");
    brand.className = "site-header__brand";
    brand.href = "index.html";
    brand.appendChild(el("span", "site-header__brand-mark", "🐾"));
    brand.appendChild(el("span", "site-header__brand-name", "Pawsome Pantry"));
    header.appendChild(brand);

    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Primary");

    var current = (location.pathname.split("/").pop() || "index.html");
    if (current === "") {
      current = "index.html";
    }

    var links = [
      { href: "index.html", label: "Home" },
      { href: "products.html", label: "Catalog" },
      { href: "about.html", label: "About" }
    ];

    links.forEach(function (link) {
      var a = el("a", "site-nav__link", link.label);
      a.href = link.href;
      if (link.href === current) {
        a.classList.add("is-active");
        a.setAttribute("aria-current", "page");
      }
      nav.appendChild(a);
    });

    // Cart link with live count badge.
    var cartLink = document.createElement("a");
    cartLink.className = "site-nav__link site-nav__cart";
    cartLink.href = "cart.html";
    if (current === "cart.html") {
      cartLink.classList.add("is-active");
      cartLink.setAttribute("aria-current", "page");
    }
    cartLink.appendChild(el("span", null, "Cart"));
    var badge = el("span", "cart-badge", "0");
    badge.setAttribute("data-cart-badge", "");
    badge.setAttribute("aria-hidden", "true");
    cartLink.appendChild(badge);
    var srCount = el("span", "visually-hidden", "0 items in cart");
    srCount.setAttribute("data-cart-badge-sr", "");
    cartLink.appendChild(srCount);
    nav.appendChild(cartLink);

    header.appendChild(nav);
    mount.appendChild(header);

    updateBadge();
  }

  /** Render the shared site footer into any [data-site-footer] element. */
  function renderFooter() {
    var mount = document.querySelector("[data-site-footer]");
    if (!mount) {
      return;
    }
    mount.textContent = "";

    var inner = el("div", "site-footer__inner");
    var year = new Date().getFullYear();
    inner.appendChild(
      el("p", "site-footer__line", "Pawsome Pantry — Quality food for happy pets.")
    );
    inner.appendChild(
      el(
        "p",
        "site-footer__line site-footer__muted",
        "Demo store. © " + year + " Pawsome Pantry. No real orders are processed."
      )
    );
    mount.appendChild(inner);
  }

  /** Update every cart badge on the page to the current item count. */
  function updateBadge() {
    var count = window.PetStore.cart ? window.PetStore.cart.getCount() : 0;
    var badges = document.querySelectorAll("[data-cart-badge]");
    Array.prototype.forEach.call(badges, function (badge) {
      badge.textContent = String(count);
      if (count > 0) {
        badge.classList.add("is-visible");
      } else {
        badge.classList.remove("is-visible");
      }
    });
    var srNodes = document.querySelectorAll("[data-cart-badge-sr]");
    Array.prototype.forEach.call(srNodes, function (node) {
      node.textContent = count + (count === 1 ? " item in cart" : " items in cart");
    });
  }

  /**
   * Build an accessible inline-SVG-free product card.
   * @param {object} product
   * @returns {HTMLElement} an <article> card containing a link to detail.
   */
  function createProductCard(product) {
    var card = el("article", "product-card");

    var link = document.createElement("a");
    link.className = "product-card__link";
    link.href = "product.html?id=" + encodeURIComponent(product.id);

    var media = el("div", "product-card__media");
    media.setAttribute("role", "img");
    media.setAttribute(
      "aria-label",
      product.name + " placeholder image"
    );
    media.appendChild(el("span", "product-card__emoji", product.emoji));
    link.appendChild(media);

    var body = el("div", "product-card__body");
    body.appendChild(el("h3", "product-card__name", product.name));

    var tags = el("div", "product-card__tags");
    tags.appendChild(el("span", "tag tag--species", speciesLabel(product.species)));
    tags.appendChild(el("span", "tag tag--category", categoryLabel(product.category)));
    body.appendChild(tags);

    body.appendChild(
      el("p", "product-card__price", formatMoney(product.price, product.currency))
    );
    link.appendChild(body);
    card.appendChild(link);
    return card;
  }

  var toastTimer = null;

  /**
   * Show a transient toast message (polite live region).
   * @param {string} message
   */
  function showToast(message) {
    var region = document.querySelector("[data-toast-region]");
    if (!region) {
      region = el("div", "toast-region");
      region.setAttribute("data-toast-region", "");
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }
    region.textContent = "";
    var toast = el("div", "toast", message);
    region.appendChild(toast);
    // Force reflow then add visible class for the transition.
    /* eslint-disable-next-line no-unused-expressions */
    toast.offsetHeight;
    toast.classList.add("is-visible");

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 2600);
  }

  /**
   * Initialize the shared chrome (header + footer) and keep the badge in
   * sync with the cart. Safe to call on every page.
   */
  function initChrome() {
    renderHeader();
    renderFooter();
    window.addEventListener("cart:changed", updateBadge);
  }

  window.PetStore.ui = {
    formatMoney: formatMoney,
    speciesLabel: speciesLabel,
    categoryLabel: categoryLabel,
    el: el,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    updateBadge: updateBadge,
    createProductCard: createProductCard,
    showToast: showToast,
    initChrome: initChrome
  };
})();
