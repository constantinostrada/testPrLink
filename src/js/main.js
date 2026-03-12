/**
 * Main JavaScript Entry Point
 * Pr-Link-task-test
 */

'use strict';

// Application state
const App = {
  name: 'Pr-Link-task-test',
  version: '1.0.0',
  initialized: false
};

/**
 * Initialize the application
 */
function init() {
  if (App.initialized) {
    console.warn('Application already initialized');
    return;
  }

  console.log(`Initializing ${App.name} v${App.version}`);

  // Initialize components
  initCounter();
  initForm();
  initNavigation();

  // Add event listeners
  setupEventListeners();

  App.initialized = true;
  console.log('Application initialized successfully');
}

/**
 * Setup global event listeners
 */
function setupEventListeners() {
  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // CTA button handler
  const ctaButton = document.getElementById('cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      const featuresSection = document.getElementById('features');
      if (featuresSection) {
        featuresSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }

  // Log page visibility changes
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      console.log('Page is hidden');
    } else {
      console.log('Page is visible');
    }
  });
}

/**
 * Handle errors globally
 */
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = App;
}
