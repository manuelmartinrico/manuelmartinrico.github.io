// Menu: mark the item whose section is in the address and report it in the status bar.
// The section highlight itself is CSS (:target), so it also works without JavaScript.
(function () {
  var items = document.querySelectorAll('.menu-item');
  var status = document.getElementById('status');
  var ready = status.textContent;
  function sync() {
    var text = ready;
    items.forEach(function (item) {
      if (item.hash === location.hash) {
        item.setAttribute('aria-current', 'true');
        text = item.dataset.status;
      } else {
        item.removeAttribute('aria-current');
      }
    });
    // Only write on change: the status bar is a live region and would be read aloud again.
    if (status.textContent !== text) status.textContent = text;
  }
  window.addEventListener('hashchange', sync);
  sync();
})();
