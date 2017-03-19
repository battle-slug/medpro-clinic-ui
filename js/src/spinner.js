'use strict';

(function() {
  var spinner = document.querySelector('#spinner');
  var spinnerOn = function() {
    // console.log('spinner on');
    spinner.classList.remove('invisible');
  };
  var spinnerOff = function() {
    // console.log('spinner off');
    spinner.classList.add('invisible');
  };
  window.onload = spinnerOn();
  document.addEventListener('DOMContentLoaded', spinnerOff);
})();
