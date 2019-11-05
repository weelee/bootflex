disableScroll = function () {
  document.documentElement.style.setProperty(
    "--scroll-y",
    `${window.scrollY}px`
  );
  const scrollY = document.documentElement.style.getPropertyValue(
    "--scroll-y"
  );
  const body = document.body;
  body.style.position = "fixed";
  body.style.top = `-${scrollY}`;
  body.style.left = "0";
  body.style.right = "0";
}

revertScroll = function () {
  const body = document.body;
  const scrollY = body.style.top;
  body.style.position = "";
  body.style.top = "";
  body.style.left = "";
  body.style.right = "";
  window.scrollTo(0, parseInt(scrollY || "0", 10) * -1);
}

function addModalBackdrop () {
  var modalBackdrop = document.createElement ('div');
  document.body.appendChild (modalBackdrop);
  modalBackdrop.classList.add ("modal-backdrop");
  modalBackdrop.classList.add ("fade");
  setTimeout (function () { modalBackdrop.classList.add ("in"); });
}

function removeModalBackdrop () {
  var modalBackdrop = document.querySelector (".modal-backdrop");
  if (modalBackdrop) {
    modalBackdrop.addEventListener ("transitionend", function () {
      document.body.removeChild (modalBackdrop);
    }, false);
    modalBackdrop.classList.remove ("in");
  }
}

function handleModalBackdrop (target) {
  if (target.classList.contains ("in")) {
    addModalBackdrop ();
  }
  else {
    removeModalBackdrop ();
  }
}

function toggleModal (target) {
  var body = document.body;

  body.classList.toggle ("modal-open");
  target.classList.toggle ("in");
  handleModalBackdrop (target);
  handleListenerModalClose (target);
}

function handleListenerModalClose (target) {
  var buttonClose = target.querySelectorAll ('[data-dismiss="modal"]');

  if (target.classList.contains ("in")) {
    buttonClose.forEach (
      function (item, index) {
        item.addEventListener ("click", onClickClose);
      }
    );
  }
  else {
    buttonClose.forEach (
      function (item, index) {
        item.removeEventListener ("click", onClickClose);
      }
    );
  }
}

function onClickClose (e) {
  var thisElement = e.currentTarget;
  var target = thisElement.closest (".modal");
  dismissModal (target);
  handleListenerModalClose (target);
  removeModalBackdrop ();
}

function dismissModal (target) {
  var body = document.body;
  body.classList.toggle ("modal-open");
  target.classList.toggle ("in");
}

function onClickButtonModal (e) {
  var thisElement = e.currentTarget;
  var target = document.querySelector (thisElement.getAttribute ('data-target'));
  toggleModal (target);
}
