// Menu: mark the entry of the view on screen and report it in the status bar.
// Switching views is CSS (:target), so it also works without JavaScript.
(function () {
  var items = document.querySelectorAll('.menu-item[data-status]');
  var other = document.querySelector('.menu-item[hreflang]');
  var status = document.getElementById('status');
  var ready = status.textContent;
  function sync() {
    var current = null;
    items.forEach(function (item) {
      if (item.hash === location.hash) current = item;
      item.removeAttribute('aria-current');
    });
    var text = current ? current.dataset.status : ready;
    // No view in the address: CSS shows the first one.
    (current || items[0]).setAttribute('aria-current', 'true');
    // Only write on change: the status bar is a live region and would be read aloud again.
    if (status.textContent !== text) status.textContent = text;
    // The other language opens on the same view.
    other.hash = location.hash;
  }
  window.addEventListener('hashchange', sync);
  sync();
})();
