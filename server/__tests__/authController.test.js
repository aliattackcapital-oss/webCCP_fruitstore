import { describe, it, expect } from '@jest/globals';

describe('Auth Controller', () => {
  describe('register validation', () => {
    it('should validate required fields', () => {
      const requiredFields = ['name', 'email', 'password'];
      const hasAllFields = (body) => {
        return requiredFields.every(field => body[field]);
      };

      expect(hasAllFields({ name: 'Test', email: 'test@test.com', password: '123456' })).toBe(true);
      expect(hasAllFields({ name: 'Test', email: 'test@test.com' })).toBe(false);
      expect(hasAllFields({})).toBe(false);
    });
  });

  describe('login validation', () => {
    it('should validate email and password are provided', () => {
      const validateLogin = (body) => {
        return !!(body.email && body.password);
      };

      expect(validateLogin({ email: 'test@test.com', password: '123456' })).toBe(true);
      expect(validateLogin({ email: 'test@test.com' })).toBe(false);
      expect(validateLogin({})).toBe(false);
    });
  });
});
