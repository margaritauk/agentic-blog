/* Home page entry script: render featured products with quick add-to-cart. */
(function () {
  "use strict";

  function init() {
    var ui = window.PetStore.ui;
    var cart = window.PetStore.cart;
    var products = window.PetStore.products || [];

    var grid = document.querySelector("[data-featured-grid]");
    if (!grid) {
      return;
    }

    var featured = products.filter(function (p) {
      return p.featured;
    });

    grid.textContent = "";
    featured.forEach(function (product) {
      var card = ui.createProductCard(product);

      // Add a quick "Add to cart" action under each featured card.
      var actions = ui.el("div", "product-card__body");
      actions.style.paddingTop = "0";
      var addBtn = ui.el("button", "btn btn--primary btn--block", "Add to cart");
      addBtn.type = "button";
      addBtn.setAttribute("aria-label", "Add " + product.name + " to cart");
      addBtn.addEventListener("click", function () {
        cart.addItem(product.id, 1);
        ui.showToast("Added " + product.name + " to cart");
      });
      actions.appendChild(addBtn);
      card.appendChild(actions);

      grid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.PetStore.ui.initChrome();
    init();
  });
})();
