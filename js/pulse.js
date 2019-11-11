/* Vanilla JS implementation of BootStrap's .collapse: */
function toggleTarget (toggle, initial) {
  var expanded = toggle.getAttribute ('aria-expanded');
  if (initial === undefined) { expanded = (expanded === "true") ? "false" : "true"; }
  toggle.setAttribute ('aria-expanded', expanded);
  var selectorTarget = toggle.getAttribute ('aria-controls');
  var targets = document.querySelectorAll (selectorTarget);
  switch (expanded) {
    case "true":
      for (var i = 0; i < targets.length; i++) {
        var target = targets[i];
        target.classList.add ("in");
      }
      break;

    case "false":
        for (var i = 0; i < targets.length; i++) {
          var target = targets[i];
          target.classList.remove ("in");
        }
          break;

    default:
      break;
  }
}

var setupCollapse = function () {

  var toggles = document.querySelectorAll ('[data-toggle="collapse"]');
  for (var i = 0; i < toggles.length; i++) {
    var toggle = toggles[i];
    toggle.addEventListener (
      'click', 
      function (e) {
        var clicked = e.currentTarget;
        toggleTarget (clicked);
      }
    );
    toggleTarget (toggle, true);
  }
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
    var buttonRemove = source.querySelector ('[data-function="remove-element"]');
    buttonRemove.style.display = "";
    buttonRemove.classList.remove ("-aria-remove-element-done-");
    _storage_addMoreDocument.push (source);
    buttonAdd.setAttribute ('_storage_addMoreDocument', _storage_addMoreDocument.length - 1);
  }
}

var setupAddMoreDocument = function () {

  var buttonsAdd = document.querySelectorAll ('[data-function="addMoreDocument"]');
  for (var i = 0; i < buttonsAdd.length; i++) {
    var buttonAdd = buttonsAdd[i];
    getAddMoreSource (buttonAdd);
    buttonAdd.addEventListener (
      'click',
      function (e) {
        var button = e.currentTarget;
        doAddMoreDocument (button);
        setupRemoveElement ();
      }
    );
    buttonAdd.classList.add ("-aria-addMoreDocument-done-");
  }
};
/* /Vanilla Add Add Document */


/* Remove Element: */
function doRemoveElement (buttonRemove) {
  var selectorElement = buttonRemove.getAttribute ('aria-controls');
  var element = buttonRemove.closest (selectorElement);
  element.parentNode.removeChild (element);
}

var setupRemoveElement = function () {
  var buttonsRemove = document.querySelectorAll ('[data-function="remove-element"]');
  for (var i = 0; i < buttonsRemove.length; i++) {
    var buttonRemove = buttonsRemove[i];
    if (buttonRemove.classList.contains ("-aria-remove-element-done-")) { continue; /* return false; */ }
    buttonRemove.addEventListener (
      'click',
      function (e) {
        var button = e.currentTarget;
        doRemoveElement (button);
      }
    );
    buttonRemove.classList.add ("-aria-remove-element-done-");
  }
};
/* /Remove Element */


/* Size reference: */
function doSizeRef () {
  var elementsSpacer = document.querySelectorAll ('[aria-sizeref]');
  for (var i = 0; i < elementsSpacer.length; i++) {
    var elementSpacer = elementsSpacer[i];
    var selectorRef = elementSpacer.getAttribute ('aria-sizeref');
    var ref = document.querySelector (selectorRef);
    var refbb = ref.getBoundingClientRect ();
    elementSpacer.style.height = refbb.height + "px";
  }
}

var setupSizeRef = function () {
  window.onresize = function () {
    doSizeRef ();
  }

  doSizeRef ();
};
/* /Size reference */


document.addEventListener("DOMContentLoaded", function() {
   setupSizeRef ();
   setupCollapse ();
   setupAddMoreDocument ();
   setupRemoveElement ();
});
