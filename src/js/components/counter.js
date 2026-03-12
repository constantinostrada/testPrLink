/**
 * Counter Component
 * Interactive counter with increment, decrement, and reset functionality
 */

'use strict';

// Counter state
let counterValue = 0;

/**
 * Initialize counter component
 */
function initCounter() {
  const counterDisplay = getElement('counter');
  const incrementBtn = getElement('increment');
  const decrementBtn = getElement('decrement');
  const resetBtn = getElement('reset');

  if (!counterDisplay || !incrementBtn || !decrementBtn || !resetBtn) {
    console.warn('Counter elements not found');
    return;
  }

  // Load saved counter value
  const savedValue = storage.get('counterValue', 0);
  counterValue = savedValue;
  updateCounterDisplay(counterDisplay);

  // Event listeners
  incrementBtn.addEventListener('click', () => {
    increment(counterDisplay);
  });

  decrementBtn.addEventListener('click', () => {
    decrement(counterDisplay);
  });

  resetBtn.addEventListener('click', () => {
    reset(counterDisplay);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Only work if not typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }

    if (e.key === '+' || e.key === '=') {
      increment(counterDisplay);
    } else if (e.key === '-' || e.key === '_') {
      decrement(counterDisplay);
    } else if (e.key === '0' || e.key.toLowerCase() === 'r') {
      reset(counterDisplay);
    }
  });

  console.log('Counter component initialized');
}

/**
 * Increment counter
 * @param {HTMLElement} display - Counter display element
 */
function increment(display) {
  counterValue++;
  updateCounterDisplay(display);
  saveCounterValue();
  animateCounter(display);
}

/**
 * Decrement counter
 * @param {HTMLElement} display - Counter display element
 */
function decrement(display) {
  counterValue--;
  updateCounterDisplay(display);
  saveCounterValue();
  animateCounter(display);
}

/**
 * Reset counter to zero
 * @param {HTMLElement} display - Counter display element
 */
function reset(display) {
  counterValue = 0;
  updateCounterDisplay(display);
  saveCounterValue();
  animateCounter(display);
}

/**
 * Update counter display
 * @param {HTMLElement} display - Counter display element
 */
function updateCounterDisplay(display) {
  display.textContent = formatNumber(counterValue);
  
  // Update color based on value
  if (counterValue > 0) {
    display.style.color = 'var(--color-success)';
  } else if (counterValue < 0) {
    display.style.color = 'var(--color-error)';
  } else {
    display.style.color = 'var(--color-primary)';
  }
}

/**
 * Animate counter on change
 * @param {HTMLElement} display - Counter display element
 */
function animateCounter(display) {
  display.style.transform = 'scale(1.1)';
  
  setTimeout(() => {
    display.style.transform = 'scale(1)';
  }, 150);
}

/**
 * Save counter value to local storage
 */
function saveCounterValue() {
  storage.set('counterValue', counterValue);
}

/**
 * Get current counter value
 * @returns {number} Current counter value
 */
function getCounterValue() {
  return counterValue;
}
