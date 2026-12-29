(function () {
  'use strict';

  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    menu.classList.toggle('hidden', !open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    burger.textContent = open ? 'Закрыть' : 'Меню';
  }

  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      burger.focus();
    }
  });

  var buttons = Array.prototype.slice.call(document.querySelectorAll('.flt'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cards-list > li'));
  var countLabel = document.getElementById('count-label');
  var emptyState = document.getElementById('empty-state');
  var resetBtn = document.getElementById('reset-filter');

  function applyFilter(city) {
    var shown = 0;
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-city') === city));
    });
    cards.forEach(function (card) {
      var match = city === 'all' || card.getAttribute('data-city') === city;
      card.classList.toggle('hidden', !match);
      if (match) shown += 1;
    });
    countLabel.textContent = 'Показано: ' + shown + ' из ' + cards.length;
    emptyState.classList.toggle('hidden', shown > 0);
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-city'));
    });
  });

  resetBtn.addEventListener('click', function () {
    applyFilter('all');
  });
})();
