// Form Validation and Handling

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => clearError(input));
    });
  }
});

async function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitButton = form.querySelector('.form__submit');
  const formData = new FormData(form);
  
  // Validate all fields
  let isValid = true;
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });
  
  if (!isValid) {
    return;
  }
  
  // Disable submit button
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  
  try {
    // Simulate form submission (replace with actual endpoint)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Show success message
    showSuccessMessage(form);
    form.reset();
  } catch (error) {
    showError(submitButton, 'Failed to send message. Please try again.');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Send Message';
  }
}

function validateField(field) {
  const value = field.value.trim();
  const type = field.type;
  const name = field.name;
  
  clearError(field);
  
  // Required validation
  if (field.hasAttribute('required') && !value) {
    showError(field, 'This field is required');
    return false;
  }
  
  // Email validation
  if (type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      showError(field, 'Please enter a valid email address');
      return false;
    }
  }
  
  // Name validation
  if (name === 'name' && value) {
    if (value.length < 2) {
      showError(field, 'Name must be at least 2 characters');
      return false;
    }
  }
  
  // Message validation
  if (name === 'message' && value) {
    if (value.length < 10) {
      showError(field, 'Message must be at least 10 characters');
      return false;
    }
  }
  
  return true;
}

function showError(field, message) {
  field.classList.add('form__input--error');
  
  const existingError = field.parentElement.querySelector('.form__error');
  if (existingError) {
    existingError.remove();
  }
  
  const errorElement = document.createElement('span');
  errorElement.className = 'form__error';
  errorElement.textContent = message;
  field.parentElement.appendChild(errorElement);
}

function clearError(field) {
  field.classList.remove('form__input--error');
  const errorElement = field.parentElement.querySelector('.form__error');
  if (errorElement) {
    errorElement.remove();
  }
}

function showSuccessMessage(form) {
  const successMessage = document.createElement('div');
  successMessage.className = 'form__success fade-in';
  successMessage.textContent = 'Thank you for your message! We\'ll get back to you soon.';
  
  form.parentElement.insertBefore(successMessage, form);
  
  setTimeout(() => {
    successMessage.remove();
  }, 5000);
}

