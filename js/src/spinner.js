'use strict';

(function() {
  var spinner = document.querySelector('#spinner');
  var spinnerOn = function() {
    spinner.classList.remove('invisible');
  };
  var spinnerOff = function() {
    spinner.classList.add('invisible');
  };
  window.onload = spinnerOn();
  document.addEventListener("DOMContentLoaded", spinnerOff);
})();
