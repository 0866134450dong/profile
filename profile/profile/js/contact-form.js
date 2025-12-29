/* ============================================
   Contact Form Module
   Form validation and submission handling
   ============================================ */

/**
 * Validate email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }
  
  // RFC 5322 compliant email regex (simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Validate contact form fields
 * @param {Object} formData - Object with name, email, message fields
 * @returns {Object} - { isValid: boolean, errors: { fieldName: errorMessage } }
 */
function validateContactForm(formData) {
  const errors = {};
  
  // Validate name (required, non-empty)
  if (!formData.name || formData.name.trim() === '') {
    errors.name = 'Please enter your name.';
  }
  
  // Validate email (required, valid format)
  if (!formData.email || formData.email.trim() === '') {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  
  // Validate message (required, non-empty)
  if (!formData.message || formData.message.trim() === '') {
    errors.message = 'Please enter your message.';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors: errors
  };
}

/**
 * Display validation errors on form
 * @param {HTMLFormElement} form - Form element
 * @param {Object} errors - Error object from validateContactForm
 */
function displayFormErrors(form, errors) {
  // Clear previous errors
  form.querySelectorAll('.form-control').forEach(input => {
    input.classList.remove('is-invalid', 'is-valid');
  });
  
  // Display new errors
  Object.keys(errors).forEach(fieldName => {
    const input = form.querySelector(`[name="${fieldName}"]`);
    if (input) {
      input.classList.add('is-invalid');
      
      // Update error message
      const feedback = input.parentElement.querySelector('.invalid-feedback');
      if (feedback) {
        feedback.textContent = errors[fieldName];
      }
    }
  });
  
  // Mark valid fields
  ['name', 'email', 'message'].forEach(fieldName => {
    if (!errors[fieldName]) {
      const input = form.querySelector(`[name="${fieldName}"]`);
      if (input && input.value.trim()) {
        input.classList.add('is-valid');
      }
    }
  });
}

/**
 * Clear form and reset state
 * @param {HTMLFormElement} form - Form element
 */
function resetForm(form) {
  form.reset();
  form.querySelectorAll('.form-control').forEach(input => {
    input.classList.remove('is-invalid', 'is-valid');
  });
}

/**
 * Initialize contact form handling
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  const submitBtn = form.querySelector('.btn-submit');
  const btnText = submitBtn?.querySelector('.btn-text');
  const btnLoading = submitBtn?.querySelector('.btn-loading');
  const successMessage = document.getElementById('formSuccess');
  
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: form.querySelector('[name="name"]').value,
      email: form.querySelector('[name="email"]').value,
      subject: form.querySelector('[name="subject"]')?.value || '',
      message: form.querySelector('[name="message"]').value
    };
    
    // Validate
    const validation = validateContactForm(formData);
    
    if (!validation.isValid) {
      displayFormErrors(form, validation.errors);
      return;
    }
    
    // Show loading state
    if (btnText) btnText.classList.add('d-none');
    if (btnLoading) btnLoading.classList.remove('d-none');
    submitBtn.disabled = true;
    
    // Save message to localStorage for admin to see
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get existing messages
      const MESSAGES_KEY = 'portfolio_messages';
      let messages = [];
      try {
        const stored = localStorage.getItem(MESSAGES_KEY);
        if (stored) {
          messages = JSON.parse(stored);
        }
      } catch (e) {
        messages = [];
      }
      
      // Add new message
      const newMessage = {
        id: Date.now(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject?.trim() || 'No Subject',
        message: formData.message.trim(),
        date: new Date().toISOString(),
        read: false
      };
      
      messages.unshift(newMessage); // Add to beginning
      
      // Save back to localStorage
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
      
      console.log('Message saved:', newMessage);
      
      // Show success message
      form.classList.add('d-none');
      if (successMessage) {
        successMessage.classList.remove('d-none');
      }
      
      // Reset form after delay
      setTimeout(() => {
        resetForm(form);
        form.classList.remove('d-none');
        if (successMessage) {
          successMessage.classList.add('d-none');
        }
      }, 5000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      // Reset button state
      if (btnText) btnText.classList.remove('d-none');
      if (btnLoading) btnLoading.classList.add('d-none');
      submitBtn.disabled = false;
    }
  });
  
  // Real-time validation on blur
  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('blur', function() {
      const formData = {
        name: form.querySelector('[name="name"]').value,
        email: form.querySelector('[name="email"]').value,
        message: form.querySelector('[name="message"]').value
      };
      
      const validation = validateContactForm(formData);
      
      // Only show error for this field
      if (validation.errors[this.name]) {
        this.classList.add('is-invalid');
        this.classList.remove('is-valid');
      } else if (this.value.trim()) {
        this.classList.remove('is-invalid');
        this.classList.add('is-valid');
      }
    });
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initContactForm);

// Export for module usage and testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isValidEmail,
    validateContactForm,
    displayFormErrors,
    resetForm
  };
}

// Expose to window for browser usage
window.contactFormModule = {
  isValidEmail,
  validateContactForm,
  displayFormErrors,
  resetForm
};
