// src/utils/validation.ts
export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    return emailRegex.test(email);
  };
  
  export const validateUsername = (username: string): { isValid: boolean; message?: string } => {
    if (username.length < 3) {
      return { isValid: false, message: 'Username must be at least 3 characters' };
    }
    
    if (username.length > 50) {
      return { isValid: false, message: 'Username must be less than 50 characters' };
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return { isValid: false, message: 'Username can only contain letters, numbers, and underscores' };
    }
    
    return { isValid: true };
  };
  
  export const validatePassword = (password: string): { isValid: boolean; message?: string } => {
    if (password.length < 6) {
      return { isValid: false, message: 'Password must be at least 6 characters' };
    }
    
    return { isValid: true };
  };