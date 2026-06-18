/* Product detail page entry script: reads ?id= and renders the product. */
(function () {
  "use strict";

  function getParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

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

    var notFound = document.querySelector("[data-not-found]");
    var detail = document.querySelector("[data-detail]");

    var id = getParam("id");
    var product = window.PetStore.getProductById(id);

    if (!product) {
      if (notFound) {
        notFound.hidden = false;
      }
      if (detail) {
        detail.hidden = true;
      }
      return;
    }

    if (notFound) {
      notFound.hidden = true;
    }
    if (detail) {
      detail.hidden = false;
    }

    document.title = product.name + " — Pawsome Pantry";

    var emoji = detail.querySelector("[data-emoji]");
    var media = detail.querySelector("[data-media]");
    var name = detail.querySelector("[data-name]");
    var price = detail.querySelector("[data-price]");
    var speciesTag = detail.querySelector("[data-species]");
    var categoryTag = detail.querySelector("[data-category]");
    var weight = detail.querySelector("[data-weight]");
    var desc = detail.querySelector("[data-desc]");
    var qtyInput = detail.querySelector("[data-qty-input]");
    var decBtn = detail.querySelector("[data-qty-dec]");
    var incBtn = detail.querySelector("[data-qty-inc]");
    var addBtn = detail.querySelector("[data-add]");

    emoji.textContent = product.emoji;
    if (media) {
      media.setAttribute("aria-label", product.name + " placeholder image");
    }
    name.textContent = product.name;
    price.textContent = ui.formatMoney(product.price, product.currency);
    speciesTag.textContent = ui.speciesLabel(product.species);
    categoryTag.textContent = ui.categoryLabel(product.category);
    weight.textContent = product.weight;
    desc.textContent = product.description;

    decBtn.addEventListener("click", function () {
      qtyInput.value = String(Math.max(1, clampQty(qtyInput.value) - 1));
    });
    incBtn.addEventListener("click", function () {
      qtyInput.value = String(clampQty(qtyInput.value) + 1);
    });
    qtyInput.addEventListener("change", function () {
      qtyInput.value = String(clampQty(qtyInput.value));
    });

    addBtn.addEventListener("click", function () {
      var qty = clampQty(qtyInput.value);
      cart.addItem(product.id, qty);
      ui.showToast(
        "Added " + qty + " × " + product.name + " to cart"
      );
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.PetStore.ui.initChrome();
    init();
  });
})();
