(function () {
  var header = document.querySelector(".site-header");
  var burger = document.querySelector(".burger");

  if (burger && header) {
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var tabs = document.querySelectorAll("[data-price-tab]");
  var blocks = document.querySelectorAll("[data-price-group]");
  var search = document.querySelector("[data-price-search]");

  function applyFilter() {
    var active = document.querySelector("[data-price-tab].is-active");
    var group = active ? active.getAttribute("data-price-tab") : "all";
    var query = search ? search.value.trim().toLowerCase() : "";

    blocks.forEach(function (block) {
      var matchGroup = group === "all" || block.getAttribute("data-price-group") === group;
      var rows = block.querySelectorAll("tbody tr");
      var visibleRows = 0;

      rows.forEach(function (row) {
        var text = row.textContent.toLowerCase();
        var matchQuery = !query || text.indexOf(query) !== -1;
        row.classList.toggle("hidden-row", !matchQuery);
        if (matchQuery) visibleRows += 1;
      });

      block.style.display = matchGroup && visibleRows > 0 ? "" : "none";
    });

    var empty = document.querySelector("[data-price-empty]");
    if (empty) {
      var anyVisible = Array.prototype.some.call(blocks, function (block) {
        return block.style.display !== "none";
      });
      empty.hidden = anyVisible;
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (item) {
        item.classList.remove("is-active");
      });
      tab.classList.add("is-active");
      applyFilter();
    });
  });

  if (search) {
    search.addEventListener("input", applyFilter);
  }

  var form = document.querySelector("[data-request-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var ok = form.querySelector(".form-ok");
      if (ok) ok.classList.add("is-visible");
      form.reset();
    });
  }
})();
