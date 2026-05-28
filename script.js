(function () {
  var yearEl = document.getElementById("year");
  var toggleBtn = document.getElementById("theme-toggle");
  var storageKey = "blog-theme";

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (toggleBtn) toggleBtn.innerHTML = "<span>☀️</span>";
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var isDark = document.body.classList.toggle("dark");
      localStorage.setItem(storageKey, isDark ? "dark" : "light");
      toggleBtn.innerHTML = isDark ? "<span>☀️</span>" : "<span>🌙</span>";
    });
  }
})();
