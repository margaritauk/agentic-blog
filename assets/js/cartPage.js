/* Cart page entry script: line items, quantity edit, remove, totals. */
(function () {
  "use strict";

  function clampQty(value) {
    var n = parseInt(value, 10);
    if (!isFinite(n) || n < 1) {
      return 1;
    }
    return n;
  }

  function init() {
    var ui = window.PetStore.ui;
    var cart = window.PetStore.cart;

    var list = document.querySelector("[data-cart-list]");
    var empty = document.querySelector("[data-cart-empty]");
    var summary = document.querySelector("[data-cart-summary]");
    var totalEl = document.querySelector("[data-cart-total]");
    var countEl = document.querySelector("[data-cart-summary-count]");
    var checkoutBtn = document.querySelector("[data-checkout-btn]");

    if (!list) {
      return;
    }

    function buildItem(item) {
      var product = item.product;
      var li = ui.el("li", "cart-item");

      var media = ui.el("div", "cart-item__media");
      media.setAttribute("role", "img");
      media.setAttribute("aria-label", product.name + " placeholder image");
      media.appendChild(ui.el("span", null, product.emoji));
      li.appendChild(media);

      var main = ui.el("div", "cart-item__main");

      var nameWrap = ui.el("div", "cart-item__name");
      var nameLink = ui.el("a", null, product.name);
      nameLink.href = "product.html?id=" + encodeURIComponent(product.id);
      nameWrap.appendChild(nameLink);
      main.appendChild(nameWrap);

      main.appendChild(
        ui.el(
          "div",
          "cart-item__unit",
          ui.formatMoney(product.price, product.currency) + " each"
        )
      );

      var controls = ui.el("div", "cart-item__controls");

      // Quantity stepper.
      var qty = ui.el("div", "qty");
      var dec = ui.el("button", "qty__btn", "−");
      dec.type = "button";
      dec.setAttribute("aria-label", "Decrease quantity of " + product.name);
      var input = document.createElement("input");
      input.className = "qty__input";
      input.type = "number";
      input.min = "1";
      input.step = "1";
      input.value = String(item.qty);
      input.setAttribute("aria-label", "Quantity of " + product.name);
      var inc = ui.el("button", "qty__btn", "+");
      inc.type = "button";
      inc.setAttribute("aria-label", "Increase quantity of " + product.name);

      dec.addEventListener("click", function () {
        var next = Math.max(1, clampQty(input.value) - 1);
        cart.setQty(product.id, next);
      });
      inc.addEventListener("click", function () {
        cart.setQty(product.id, clampQty(input.value) + 1);
      });
      input.addEventListener("change", function () {
        cart.setQty(product.id, clampQty(input.value));
      });

      qty.appendChild(dec);
      qty.appendChild(input);
      qty.appendChild(inc);
      controls.appendChild(qty);

      controls.appendChild(
        ui.el(
          "div",
          "cart-item__subtotal",
          ui.formatMoney(item.lineTotalCents, product.currency)
        )
      );

      var remove = ui.el("button", "link-btn", "Remove");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove " + product.name + " from cart");
      remove.addEventListener("click", function () {
        cart.removeItem(product.id);
        ui.showToast("Removed " + product.name + " from cart");
      });
      controls.appendChild(remove);

      main.appendChild(controls);
      li.appendChild(main);
      return li;
    }

    function render() {
      var items = cart.getItemsDetailed();
      list.textContent = "";

      var hasItems = items.length > 0;

      if (hasItems) {
        items.forEach(function (item) {
          list.appendChild(buildItem(item));
        });
      }

      list.hidden = !hasItems;
      if (empty) {
        empty.hidden = hasItems;
      }
      if (summary) {
        summary.hidden = !hasItems;
      }
      if (totalEl) {
        totalEl.textContent = ui.formatMoney(cart.getTotalCents(), "USD");
      }
      if (countEl) {
        var count = cart.getCount();
        countEl.textContent = count + (count === 1 ? " item" : " items");
      }
      if (checkoutBtn) {
        checkoutBtn.disabled = !hasItems;
        checkoutBtn.setAttribute("aria-disabled", String(!hasItems));
      }
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", function () {
        if (cart.getCount() > 0) {
          window.location.href = "checkout.html";
        }
      });
    }

    // Re-render whenever the cart changes (this tab or another).
    window.addEventListener("cart:changed", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.PetStore.ui.initChrome();
    init();
  });
})();
