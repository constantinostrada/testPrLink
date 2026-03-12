/**
 * Tests for helper functions
 */

import {
  formatDate,
  debounce,
  capitalize,
  truncate,
  generateId,
} from '../src/js/utils/helpers.js';

describe('Helper Functions', () => {
  describe('formatDate', () => {
    test('should format date correctly', () => {
      const date = new Date('2024-01-15');
      const formatted = formatDate(date);
      expect(formatted).toContain('January');
      expect(formatted).toContain('15');
      expect(formatted).toContain('2024');
    });

    test('should throw error for invalid date', () => {
      expect(() => formatDate('invalid')).toThrow('Invalid date provided');
    });
  });

  describe('capitalize', () => {
    test('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    test('should handle empty string', () => {
      expect(capitalize('')).toBe('');
    });

    test('should handle non-string input', () => {
      expect(capitalize(123)).toBe('');
      expect(capitalize(null)).toBe('');
    });
  });

  describe('truncate', () => {
    test('should truncate long strings', () => {
      const str = 'This is a very long string that needs truncation';
      expect(truncate(str, 20)).toBe('This is a very lo...');
    });

    test('should not truncate short strings', () => {
      const str = 'Short';
      expect(truncate(str, 20)).toBe('Short');
    });

    test('should use custom ending', () => {
      const str = 'This is a long string';
      expect(truncate(str, 10, '---')).toBe('This i---');
    });
  });

  describe('generateId', () => {
    test('should generate ID with default length', () => {
      const id = generateId();
      expect(id).toHaveLength(8);
    });

    test('should generate ID with custom length', () => {
      const id = generateId(16);
      expect(id).toHaveLength(16);
    });

    test('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe('debounce', () => {
    jest.useFakeTimers();

    test('should debounce function calls', () => {
      const func = jest.fn();
      const debouncedFunc = debounce(func, 100);

      debouncedFunc();
      debouncedFunc();
      debouncedFunc();

      expect(func).not.toHaveBeenCalled();

      jest.runAllTimers();

      expect(func).toHaveBeenCalledTimes(1);
    });
  });
});
