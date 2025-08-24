
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};


export const validatePassword = (password) => {
  return password.length >= 6;
};


export const validateName = (name) => {
  return name.trim().length >= 3;
};

export const validateLoginForm = (email, password) => {
  const errors = {};

  // Email Validation
  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!validateEmail(email)) {
    errors.email = "Please enter a valid email (e.g., sonam@gmail.com).";
  }

  // Password Validation
  if (!password.trim()) {
    errors.password = "Password is required.";
  } else if (!validatePassword(password)) {
    errors.password = "Password must be at least 6 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// ==========================
// 🔹 SIGNUP FORM VALIDATION
// ==========================
export const validateSignupForm = (name, email, password) => {
  const errors = {};

  // Name Validation
  if (!name.trim()) {
    errors.name = "Name is required.";
  } else if (!validateName(name)) {
    errors.name = "Name must be at least 3 characters.";
  }

  // Email Validation
  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!validateEmail(email)) {
    errors.email = "Please enter a valid email (e.g., sonam@gmail.com).";
  }

  // Password Validation
  if (!password.trim()) {
    errors.password = "Password is required.";
  } else if (!validatePassword(password)) {
    errors.password = "Password must be at least 6 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
