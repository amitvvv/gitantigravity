import * as operations from '../operations';

describe('Operations Module', () => {
  describe('add', () => {
    test('should add two positive numbers', () => {
      expect(operations.add(5, 3)).toBe(8);
    });

    test('should add positive and negative numbers', () => {
      expect(operations.add(10, -5)).toBe(5);
    });

    test('should add two negative numbers', () => {
      expect(operations.add(-5, -3)).toBe(-8);
    });

    test('should add zero', () => {
      expect(operations.add(0, 5)).toBe(5);
      expect(operations.add(5, 0)).toBe(5);
    });

    test('should handle floating point numbers', () => {
      expect(operations.add(1.5, 2.5)).toBeCloseTo(4, 1);
    });
  });

  describe('subtract', () => {
    test('should subtract two positive numbers', () => {
      expect(operations.subtract(10, 4)).toBe(6);
    });

    test('should subtract negative from positive', () => {
      expect(operations.subtract(10, -5)).toBe(15);
    });

    test('should handle negative results', () => {
      expect(operations.subtract(5, 10)).toBe(-5);
    });

    test('should handle floating point numbers', () => {
      expect(operations.subtract(5.5, 2.3)).toBeCloseTo(3.2, 1);
    });
  });

  describe('multiply', () => {
    test('should multiply two positive numbers', () => {
      expect(operations.multiply(7, 8)).toBe(56);
    });

    test('should multiply by zero', () => {
      expect(operations.multiply(5, 0)).toBe(0);
    });

    test('should handle negative numbers', () => {
      expect(operations.multiply(-5, 3)).toBe(-15);
      expect(operations.multiply(-5, -3)).toBe(15);
    });

    test('should handle floating point numbers', () => {
      expect(operations.multiply(2.5, 4)).toBe(10);
    });
  });

  describe('divide', () => {
    test('should divide two numbers', () => {
      expect(operations.divide(20, 4)).toBe(5);
    });

    test('should handle decimal division', () => {
      expect(operations.divide(10, 4)).toBeCloseTo(2.5, 1);
    });

    test('should throw error on division by zero', () => {
      expect(() => operations.divide(10, 0)).toThrow(operations.InvalidOperationError);
      expect(() => operations.divide(10, 0)).toThrow('Division by zero is not allowed');
    });

    test('should handle negative numbers', () => {
      expect(operations.divide(-20, 4)).toBe(-5);
      expect(operations.divide(-20, -4)).toBe(5);
    });
  });

  describe('power', () => {
    test('should calculate positive powers', () => {
      expect(operations.power(2, 8)).toBe(256);
      expect(operations.power(3, 3)).toBe(27);
    });

    test('should handle zero exponent', () => {
      expect(operations.power(5, 0)).toBe(1);
    });

    test('should handle negative exponents', () => {
      expect(operations.power(2, -1)).toBeCloseTo(0.5, 1);
    });
  });

  describe('modulo', () => {
    test('should calculate modulo correctly', () => {
      expect(operations.modulo(17, 5)).toBe(2);
      expect(operations.modulo(20, 7)).toBe(6);
    });

    test('should throw error on modulo by zero', () => {
      expect(() => operations.modulo(10, 0)).toThrow(operations.InvalidOperationError);
      expect(() => operations.modulo(10, 0)).toThrow('Modulo by zero is not allowed');
    });

    test('should handle negative numbers', () => {
      expect(operations.modulo(-17, 5)).toBe(-2);
      expect(operations.modulo(17, -5)).toBe(2);
    });
  });

  describe('squareRoot', () => {
    test('should calculate square root', () => {
      expect(operations.squareRoot(16)).toBe(4);
      expect(operations.squareRoot(25)).toBe(5);
    });

    test('should handle decimal square roots', () => {
      expect(operations.squareRoot(2)).toBeCloseTo(1.414, 3);
    });

    test('should handle zero', () => {
      expect(operations.squareRoot(0)).toBe(0);
    });

    test('should throw error on negative number', () => {
      expect(() => operations.squareRoot(-9)).toThrow(operations.InvalidOperationError);
      expect(() => operations.squareRoot(-9)).toThrow('Square root of negative number is not allowed');
    });
  });
});
