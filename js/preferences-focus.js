// Recommendation preferences live on one page (preferences.html).
// Links such as "حدّد الآن" open it at the section the user came to fix:
// preferences.html#cnActivitySection / #cnRegionSection. The section is scrolled into
// view and highlighted (.cn-block:focus).
(function () {
  function focusFromHash() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    if (!id) return;
    var section = document.getElementById(id);
    if (!section || !section.classList.contains("cn-block")) return;
    section.scrollIntoView({ block: "start", behavior: "smooth" });
    section.focus({ preventScroll: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", focusFromHash);
  else focusFromHash();
  window.addEventListener("hashchange", focusFromHash);
})();
