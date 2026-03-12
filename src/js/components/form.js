/**
 * Form Component
 * Handle contact form validation and submission
 */

'use strict';

/**
 * Initialize form component
 */
function initForm() {
  const form = getElement('contact-form');
  
  if (!form) {
    console.warn('Contact form not found');
    return;
  }

  form.addEventListener('submit', handleFormSubmit);

  // Real-time validation
  const emailInput = getElement('email');
  if (emailInput) {
    emailInput.addEventListener('blur', validateEmailInput);
    emailInput.addEventListener('input', debounce(validateEmailInput, 500));
  }

  console.log('Form component initialized');
}

/**
 * Handle form submission
 * @param {Event} e - Submit event
 */
async function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  // Validate form
  if (!validateForm(data)) {
    return;
  }

  // Show loading state
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = 'Sending...';
  submitButton.disabled = true;

  try {
    // Simulate API call
    await sleep(1500);
    
    // Success
    console.log('Form submitted:', data);
    showFormMessage('success', 'Message sent successfully!');
    form.reset();
    
    // Save to storage for demo
    const submissions = storage.get('formSubmissions', []);
    submissions.push({
      ...data,
      timestamp: new Date().toISOString()
    });
    storage.set('formSubmissions', submissions);
    
  } catch (error) {
    console.error('Form submission error:', error);
    showFormMessage('error', 'Failed to send message. Please try again.');
  } finally {
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }
}

/**
 * Validate entire form
 * @param {Object} data - Form data
 * @returns {boolean} Whether form is valid
 */
function validateForm(data) {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  }

  if (!isValidEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long');
  }

  if (errors.length > 0) {
    showFormMessage('error', errors.join('. '));
    return false;
  }

  return true;
}

/**
 * Validate email input field
 * @param {Event} e - Input event
 */
function validateEmailInput(e) {
  const input = e.target;
  const email = input.value.trim();

  if (email.length === 0) {
    clearInputError(input);
    return;
  }

  if (!isValidEmail(email)) {
    showInputError(input, 'Please enter a valid email address');
  } else {
    clearInputError(input);
  }
}

/**
 * Show input error
 * @param {HTMLElement} input - Input element
 * @param {string} message - Error message
 */
function showInputError(input, message) {
  input.style.borderColor = 'var(--color-error)';
  
  let errorElement = input.nextElementSibling;
  
  if (!errorElement || !errorElement.classList.contains('form-error')) {
    errorElement = createElement('span', {
      className: 'form-error',
      style: 'color: var(--color-error); font-size: var(--font-size-sm); margin-top: var(--spacing-xs); display: block;'
    }, [message]);
    input.parentNode.insertBefore(errorElement, input.nextSibling);
  } else {
    errorElement.textContent = message;
  }
}

/**
 * Clear input error
 * @param {HTMLElement} input - Input element
 */
function clearInputError(input) {
  input.style.borderColor = '';
  
  const errorElement = input.nextElementSibling;
  if (errorElement && errorElement.classList.contains('form-error')) {
    errorElement.remove();
  }
}

/**
 * Show form message
 * @param {string} type - Message type (success/error)
 * @param {string} message - Message text
 */
function showFormMessage(type, message) {
  const form = getElement('contact-form');
  if (!form) return;

  // Remove existing message
  const existingMessage = form.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  const color = type === 'success' ? 'var(--color-success)' : 'var(--color-error)';
  const icon = type === 'success' ? '✓' : '✗';

  const messageElement = createElement('div', {
    className: 'form-message',
    style: `
      padding: var(--spacing-md);
      margin-top: var(--spacing-md);
      background-color: ${type === 'success' ? '#d1fae5' : '#fee2e2'};
      color: ${color};
      border-radius: var(--radius-md);
      text-align: center;
      font-weight: var(--font-weight-medium);
    `
  }, [`${icon} ${message}`]);

  form.appendChild(messageElement);

  // Auto remove after 5 seconds
  setTimeout(() => {
    messageElement.style.transition = 'opacity var(--transition-base)';
    messageElement.style.opacity = '0';
    setTimeout(() => messageElement.remove(), 300);
  }, 5000);
}
