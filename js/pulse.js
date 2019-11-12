/* https://vanillajstoolkit.com/polyfills/ */
if (window.NodeList && !NodeList.prototype.forEach) {
	NodeList.prototype.forEach = function (callback, thisArg) {
		thisArg = thisArg || window;
		for (var i = 0; i < this.length; i++) {
			callback.call(thisArg, this[i], i, this);
		}
	};
}

if (!Array.prototype.forEach) {
	Array.prototype.forEach = function (callback, thisArg) {
		thisArg = thisArg || window;
		for (var i = 0; i < this.length; i++) {
			callback.call(thisArg, this[i], i, this);
		}
	};
}

if (!Element.prototype.closest) {
	if (!Element.prototype.matches) {
		Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
	}
	Element.prototype.closest = function (s) {
		var el = this;
		var ancestor = this;
		if (!document.documentElement.contains(el)) return null;
		do {
			if (ancestor.matches(s)) return ancestor;
			ancestor = ancestor.parentElement;
		} while (ancestor !== null);
		return null;
	};
}
/* END polyfills */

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
          var clicked = e.currentTarget;
          toggleTarget (clicked);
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
    var buttonRemove = source.querySelector ('[data-function="remove-element"]');
    buttonRemove.style.display = "";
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
          var button = e.currentTarget;
          doAddMoreDocument (button);
          setupRemoveElement ();
        }
      );
      buttonAdd.classList.add ("-aria-addMoreDocument-done-");
    }
  );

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
  buttonsRemove.forEach (
    function (buttonRemove) {
      if (buttonRemove.classList.contains ("-aria-remove-element-done-")) { return; }
      buttonRemove.addEventListener (
        'click',
        function (e) {
          var button = e.currentTarget;
          doRemoveElement (button);
        }
      );
      buttonRemove.classList.add ("-aria-remove-element-done-");
    }
  );
};
/* /Remove Element */


/* Size reference: */
function doSizeRef () {
  var elementsSpacer = document.querySelectorAll ('[aria-sizeref]');
  elementsSpacer.forEach (
    function (elementSpacer) {
      var selectorRef = elementSpacer.getAttribute ('aria-sizeref');
      var ref = document.querySelector (selectorRef);
      var refbb = ref.getBoundingClientRect ();
      elementSpacer.style.height = refbb.height + "px";
    }
  );
}

var setupSizeRef = function () {
  window.onresize = function () {
    doSizeRef ();
  }

  doSizeRef ();
};
/* /Size reference */


/* Countdown: */
function onTimerExpire (timer) {
  window.close ();
}

function timerStart (timer) {
  var seconds = parseInt (timer.getAttribute ('data-timer'));
  if (isNaN (seconds)) {
    return;
  }

  window._timer_pulse.push (
    setInterval (
      function () {
        if (seconds === 0) {
          clearInterval (window._timer_pulse[timer.getAttribute ('_timer-pulse')]);
          var callback = timer.getAttribute ('aria-callback');
          if (callback) {
            var fn = window[callback];
            if (typeof fn === "function") {
              fn.call (this, timer);
            }
          }
        }
        else {
          seconds -= 1;
          timer.innerHTML = seconds;
        }
      },
      1000
    )
  );

  timer.setAttribute ('_timer-pulse', window._timer_pulse.length - 1);
}

var setupTimer = function () {
  window._timer_pulse = [];
  var timers = document.querySelectorAll ('[data-timer]');
  timers.forEach (
    function (timer) {
      timerStart (timer);
    }
  );
};
/* /Countdown */


document.addEventListener("DOMContentLoaded", function() {
   setupSizeRef ();
   setupCollapse ();
   setupAddMoreDocument ();
   setupRemoveElement ();
   setupTimer ();
});
