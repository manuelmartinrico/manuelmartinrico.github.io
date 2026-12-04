// Menu: mark the chosen item, move the "focus rectangle" to its section and
// report it in the status bar. Without JavaScript the links still jump to the section.
(function () {
  var items = document.querySelectorAll('.menu-item');
  var status = document.getElementById('status');
  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (other) { other.removeAttribute('aria-current'); });
      document.querySelectorAll('.is-selected').forEach(function (el) { el.classList.remove('is-selected'); });
      item.setAttribute('aria-current', 'true');
      document.getElementById(item.dataset.target).classList.add('is-selected');
      status.textContent = item.dataset.status;
    });
  });
})();
