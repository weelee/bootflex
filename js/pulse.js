/* Vanilla JS implementation of BootStrap's .collapse: */
function toggleTarget (toggle, initial) {
  var expanded = toggle.getAttribute ('aria-expanded');
  if (initial === undefined) { expanded = (expanded === "true") ? "false" : "true"; }
  toggle.setAttribute ('aria-expanded', expanded);
  var selectorTarget = toggle.getAttribute ('aria-controls');
  var targets = document.querySelectorAll (selectorTarget);
  switch (expanded) {
    case "true":
      targets.forEach (
        function (target) {
          target.classList.add ("in");
        }
      );     
      break;

    case "false":
        targets.forEach (
          function (target) {
            target.classList.remove ("in");
          }
        );     
        break;

    default:
      break;
  }
}

var setupCollapse = function () {

  var toggles = document.querySelectorAll ('[data-toggle="collapse"]');
  toggles.forEach (
    function (toggle) {
      toggle.addEventListener (
        'click', 
        function (e) {
          toggleTarget (toggle);
        }
      );
      toggleTarget (toggle, true);
    }
  );
};
/* /Vanilla JS implementation of BootStrap's .collapse */

/* Vanilla Add Add Document: */
var _storage_addMoreDocument = [];

function doAddMoreDocument (buttonAdd) {
  var index = parseInt (buttonAdd.getAttribute ('_storage_addMoreDocument'));
  if (!isNaN (index)) {
    var source = _storage_addMoreDocument[index].cloneNode (true);
    var selectorPlacement = buttonAdd.getAttribute ('aria-appendto');
    var placement = document.querySelector (selectorPlacement);
    placement.appendChild (source);
  }
}

function getAddMoreSource (buttonAdd) {
  var selectorSource = buttonAdd.getAttribute ('aria-source');
  var sources = document.querySelectorAll (selectorSource);
  if (sources.length > 0) {
    var source = sources[sources.length - 1].cloneNode (true);
    _storage_addMoreDocument.push (source);
    buttonAdd.setAttribute ('_storage_addMoreDocument', _storage_addMoreDocument.length - 1);
  }
}

var setupAddMoreDocument = function () {

  var buttonsAdd = document.querySelectorAll ('[data-function="addMoreDocument"]');
  buttonsAdd.forEach (
    function (buttonAdd) {
      getAddMoreSource (buttonAdd);
      buttonAdd.addEventListener (
        'click',
        function (e) {
          doAddMoreDocument (buttonAdd);
        }
      );
    }
  );

};
/* /Vanilla Add Add Document */

document.addEventListener("DOMContentLoaded", function() {
   setupCollapse ();
   setupAddMoreDocument ();
});
