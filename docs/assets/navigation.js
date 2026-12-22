// Keep the native disclosure usable with a keyboard and when following a fragment.
(function () {
  var menu = document.querySelector(".nav-more");
  if (!menu) return;
  function revealSection() {
    var section = document.getElementById(location.hash.slice(1));
    var guide = section && section.querySelector(".read-more");
    if (guide) guide.open = true;
  }
  revealSection();
  window.addEventListener("hashchange", revealSection);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) revealSection();
    if (menu.open && (!menu.contains(event.target) || event.target.closest("a"))) menu.open = false;
  });
  document.addEventListener("focusin", function (event) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}());
