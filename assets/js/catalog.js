/* Catalog page entry script: search, filters, sort, and rendering. */
(function () {
  "use strict";

  function init() {
    var ui = window.PetStore.ui;
    var products = window.PetStore.products || [];

    var grid = document.querySelector("[data-product-grid]");
    var noResults = document.querySelector("[data-no-results]");
    var resultsCount = document.querySelector("[data-results-count]");
    var searchInput = document.querySelector("[data-search]");
    var sortSelect = document.querySelector("[data-sort]");
    var speciesInputs = document.querySelectorAll("[data-filter-species]");
    var categoryInputs = document.querySelectorAll("[data-filter-category]");
    var clearBtn = document.querySelector("[data-clear-filters]");

    if (!grid) {
      return;
    }

    function checkedValues(nodeList) {
      var values = [];
      Array.prototype.forEach.call(nodeList, function (node) {
        if (node.checked) {
          values.push(node.value);
        }
      });
      return values;
    }

    function getFiltered() {
      var query = (searchInput.value || "").trim().toLowerCase();
      var species = checkedValues(speciesInputs);
      var categories = checkedValues(categoryInputs);

      var list = products.filter(function (p) {
        // Search matches name OR description (case-insensitive).
        if (query) {
          var hay = (p.name + " " + p.description).toLowerCase();
          if (hay.indexOf(query) === -1) {
            return false;
          }
        }
        // Species AND category filters combine with AND across groups,
        // OR within a group.
        if (species.length && species.indexOf(p.species) === -1) {
          return false;
        }
        if (categories.length && categories.indexOf(p.category) === -1) {
          return false;
        }
        return true;
      });

      var sort = sortSelect.value;
      list.sort(function (a, b) {
        if (sort === "price-asc") {
          return a.price - b.price;
        }
        if (sort === "price-desc") {
          return b.price - a.price;
        }
        if (sort === "name-desc") {
          return b.name.localeCompare(a.name);
        }
        // default: name ascending
        return a.name.localeCompare(b.name);
      });

      return list;
    }

    function render() {
      var list = getFiltered();
      grid.textContent = "";

      list.forEach(function (product) {
        grid.appendChild(ui.createProductCard(product));
      });

      var hasResults = list.length > 0;
      grid.hidden = !hasResults;
      if (noResults) {
        noResults.hidden = hasResults;
      }
      if (resultsCount) {
        resultsCount.textContent =
          list.length + (list.length === 1 ? " product" : " products");
      }
    }

    function clearFilters() {
      searchInput.value = "";
      sortSelect.value = "name-asc";
      Array.prototype.forEach.call(speciesInputs, function (n) {
        n.checked = false;
      });
      Array.prototype.forEach.call(categoryInputs, function (n) {
        n.checked = false;
      });
      render();
    }

    searchInput.addEventListener("input", render);
    sortSelect.addEventListener("change", render);
    Array.prototype.forEach.call(speciesInputs, function (n) {
      n.addEventListener("change", render);
    });
    Array.prototype.forEach.call(categoryInputs, function (n) {
      n.addEventListener("change", render);
    });
    if (clearBtn) {
      clearBtn.addEventListener("click", clearFilters);
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.PetStore.ui.initChrome();
    init();
  });
})();
