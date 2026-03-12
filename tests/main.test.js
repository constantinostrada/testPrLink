/**
 * Tests for main application
 */

import { validateForm } from '../src/js/main.js';

describe('Main Application', () => {
  describe('validateForm', () => {
    test('should validate correct form data', () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        message: 'Hello, this is a test message',
      };

      expect(validateForm(validData)).toBe(true);
    });

    test('should reject empty name', () => {
      const invalidData = {
        name: '',
        email: 'john@example.com',
        message: 'Hello',
      };

      expect(validateForm(invalidData)).toBe(false);
    });

    test('should reject invalid email', () => {
      const invalidData = {
        name: 'John Doe',
        email: 'invalid-email',
        message: 'Hello',
      };

      expect(validateForm(invalidData)).toBe(false);
    });

    test('should reject empty message', () => {
      const invalidData = {
        name: 'John Doe',
        email: 'john@example.com',
        message: '',
      };

      expect(validateForm(invalidData)).toBe(false);
    });
  });
});
