/* Checkout page entry script: order summary, validation, confirmation.
 * Simulated only — no real payment and no network requests. */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function generateRef() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var ref = "";
    for (var i = 0; i < 6; i++) {
      ref += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return "PET-" + ref;
  }

  function init() {
    var ui = window.PetStore.ui;
    var cart = window.PetStore.cart;

    var summaryList = document.querySelector("[data-summary-list]");
    var summaryTotal = document.querySelector("[data-summary-total]");
    var checkoutSection = document.querySelector("[data-checkout-section]");
    var emptyState = document.querySelector("[data-checkout-empty]");
    var form = document.querySelector("[data-checkout-form]");
    var confirmation = document.querySelector("[data-confirmation]");
    var refEl = document.querySelector("[data-order-ref]");
    var confirmName = document.querySelector("[data-confirm-name]");

    if (!form) {
      return;
    }

    function renderSummary() {
      var items = cart.getItemsDetailed();
      summaryList.textContent = "";

      if (items.length === 0) {
        if (checkoutSection) {
          checkoutSection.hidden = true;
        }
        if (emptyState) {
          emptyState.hidden = false;
        }
        return;
      }

      if (checkoutSection) {
        checkoutSection.hidden = false;
      }
      if (emptyState) {
        emptyState.hidden = true;
      }

      items.forEach(function (item) {
        var li = ui.el("li", "order-summary__item");
        li.appendChild(
          ui.el(
            "span",
            null,
            item.product.emoji + " " + item.product.name + " × " + item.qty
          )
        );
        li.appendChild(
          ui.el(
            "span",
            null,
            ui.formatMoney(item.lineTotalCents, item.product.currency)
          )
        );
        summaryList.appendChild(li);
      });

      summaryTotal.textContent = ui.formatMoney(cart.getTotalCents(), "USD");
    }

    var fields = [
      { name: "name", validate: function (v) { return v.trim().length > 0; },
        message: "Please enter your name." },
      { name: "email", validate: function (v) { return EMAIL_RE.test(v.trim()); },
        message: "Please enter a valid email address." },
      { name: "address", validate: function (v) { return v.trim().length > 0; },
        message: "Please enter your shipping address." }
    ];

    function setError(field, message) {
      var input = form.querySelector("[name='" + field.name + "']");
      var errorEl = form.querySelector("[data-error-for='" + field.name + "']");
      if (message) {
        if (input) {
          input.classList.add("has-error");
          input.setAttribute("aria-invalid", "true");
        }
        if (errorEl) {
          errorEl.textContent = message;
        }
      } else {
        if (input) {
          input.classList.remove("has-error");
          input.removeAttribute("aria-invalid");
        }
        if (errorEl) {
          errorEl.textContent = "";
        }
      }
    }

    function validate() {
      var valid = true;
      var firstInvalid = null;
      fields.forEach(function (field) {
        var input = form.querySelector("[name='" + field.name + "']");
        var value = input ? input.value : "";
        if (!field.validate(value)) {
          setError(field, field.message);
          valid = false;
          if (!firstInvalid) {
            firstInvalid = input;
          }
        } else {
          setError(field, "");
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return valid;
    }

    // Clear a field's error as the user corrects it.
    fields.forEach(function (field) {
      var input = form.querySelector("[name='" + field.name + "']");
      if (input) {
        input.addEventListener("input", function () {
          if (field.validate(input.value)) {
            setError(field, "");
          }
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (cart.getCount() === 0) {
        return;
      }
      if (!validate()) {
        return;
      }

      var nameInput = form.querySelector("[name='name']");
      var customerName = nameInput ? nameInput.value.trim() : "";
      var ref = generateRef();

      cart.clear();

      if (refEl) {
        refEl.textContent = ref;
      }
      if (confirmName) {
        confirmName.textContent = customerName;
      }
      if (checkoutSection) {
        checkoutSection.hidden = true;
      }
      if (confirmation) {
        confirmation.hidden = false;
        confirmation.focus();
        confirmation.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    renderSummary();
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.PetStore.ui.initChrome();
    init();
  });
})();
