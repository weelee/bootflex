function toggleTarget (toggle, expanded) {
  var selectorTarget = toggle.getAttribute ('aria-controls');
  var target = document.querySelector ("#" + selectorTarget);
  switch (expanded) {
    case "true":
      target.classList.add ("in");
      break;
    case "false":
        target.classList.remove ("in");
      break;
    default:
      break;
  }
}

setupCollapse = function () {

  var toggles = document.querySelectorAll ('[data-toggle="collapse"]');
  toggles.forEach (
    function (toggle) {
      var expanded = toggle.getAttribute ('aria-expanded');
      if (expanded) {
        toggleTarget (toggle, expanded);
      }

      toggle.addEventListener (
        'click', 
        function (e) {
          var expanded = toggle.getAttribute ('aria-expanded');
          expanded = (expanded === "true") ? "false" : "true";
          toggle.setAttribute ('aria-expanded', expanded);
          toggleTarget (toggle, expanded);
        }
      );
    }
  );
};


document.addEventListener("DOMContentLoaded", function() {
   setupCollapse ();
});
