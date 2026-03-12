/**
 * Navigation Component
 * Handle mobile menu toggle and navigation interactions
 */

'use strict';

let mobileMenuOpen = false;

/**
 * Initialize navigation component
 */
function initNavigation() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navList = document.querySelector('.nav-list');
  
  if (!mobileMenuToggle || !navList) {
    console.warn('Navigation elements not found');
    return;
  }

  // Mobile menu toggle
  mobileMenuToggle.addEventListener('click', () => {
    toggleMobileMenu(navList, mobileMenuToggle);
  });

  // Close mobile menu when clicking nav links
  const navLinks = navList.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenuOpen) {
        toggleMobileMenu(navList, mobileMenuToggle);
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileMenuOpen && 
        !navList.contains(e.target) && 
        !mobileMenuToggle.contains(e.target)) {
      toggleMobileMenu(navList, mobileMenuToggle);
    }
  });

  // Handle scroll for header shadow
  handleHeaderScroll();
  window.addEventListener('scroll', throttle(handleHeaderScroll, 100));

  // Highlight active section in navigation
  window.addEventListener('scroll', throttle(highlightActiveSection, 200));

  console.log('Navigation component initialized');
}

/**
 * Toggle mobile menu
 * @param {HTMLElement} navList - Navigation list element
 * @param {HTMLElement} toggle - Menu toggle button
 */
function toggleMobileMenu(navList, toggle) {
  mobileMenuOpen = !mobileMenuOpen;
  
  if (mobileMenuOpen) {
    navList.style.display = 'flex';
    navList.style.flexDirection = 'column';
    navList.style.position = 'absolute';
    navList.style.top = 'var(--header-height)';
    navList.style.left = '0';
    navList.style.right = '0';
    navList.style.backgroundColor = 'var(--color-white)';
    navList.style.padding = 'var(--spacing-lg)';
    navList.style.boxShadow = 'var(--shadow-lg)';
    navList.style.zIndex = 'var(--z-index-dropdown)';
    
    // Animate hamburger to X
    const hamburger = toggle.querySelector('.hamburger');
    if (hamburger) {
      hamburger.style.backgroundColor = 'transparent';
    }
    
    toggle.setAttribute('aria-expanded', 'true');
  } else {
    navList.style.display = '';
    navList.style.flexDirection = '';
    navList.style.position = '';
    navList.style.top = '';
    navList.style.left = '';
    navList.style.right = '';
    navList.style.backgroundColor = '';
    navList.style.padding = '';
    navList.style.boxShadow = '';
    
    // Animate X back to hamburger
    const hamburger = toggle.querySelector('.hamburger');
    if (hamburger) {
      hamburger.style.backgroundColor = '';
    }
    
    toggle.setAttribute('aria-expanded', 'false');
  }
}

/**
 * Handle header scroll effect
 */
function handleHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  if (window.scrollY > 50) {
    header.style.boxShadow = 'var(--shadow-md)';
  } else {
    header.style.boxShadow = 'var(--shadow-sm)';
  }
}

/**
 * Highlight active section in navigation
 */
function highlightActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop - 100) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    link.style.backgroundColor = '';
    
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.style.color = 'var(--color-primary)';
      link.style.backgroundColor = 'var(--color-gray-50)';
    }
  });
}

/**
 * Scroll to top function
 */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
