import { Calculator } from '../calculator';

describe('Calculator Class', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('initialization and reset', () => {
    test('should initialize with value 0', () => {
      expect(calculator.getValue()).toBe(0);
    });

    test('should reset calculator state', () => {
      calculator.getValue();
      calculator.reset();
      expect(calculator.getValue()).toBe(0);
    });
  });

  describe('basic operations', () => {
    test('should perform addition', () => {
      expect(calculator.add(10, 5)).toBe(15);
    });

    test('should perform subtraction', () => {
      expect(calculator.subtract(10, 3)).toBe(7);
    });

    test('should perform multiplication', () => {
      expect(calculator.multiply(6, 7)).toBe(42);
    });

    test('should perform division', () => {
      expect(calculator.divide(20, 4)).toBe(5);
    });
  });

  describe('advanced operations', () => {
    test('should perform power calculation', () => {
      expect(calculator.power(2, 10)).toBe(1024);
    });

    test('should perform modulo operation', () => {
      expect(calculator.modulo(25, 7)).toBe(4);
    });

    test('should calculate square root', () => {
      expect(calculator.squareRoot(36)).toBe(6);
    });

    test('should calculate absolute value', () => {
      expect(calculator.absolute(-42)).toBe(42);
      expect(calculator.absolute(42)).toBe(42);
      expect(calculator.absolute(0)).toBe(0);
    });
  });

  describe('rounding', () => {
    test('should round to nearest integer by default', () => {
      expect(calculator.round(3.7)).toBe(4);
      expect(calculator.round(3.2)).toBe(3);
    });

    test('should round to specified decimal places', () => {
      expect(calculator.round(3.14159, 2)).toBe(3.14);
      expect(calculator.round(3.14159, 4)).toBe(3.1416);
    });

    test('should handle negative numbers', () => {
      expect(calculator.round(-3.7)).toBe(-4);
      expect(calculator.round(-3.14159, 2)).toBe(-3.14);
    });
  });

  describe('error handling', () => {
    test('should throw error on division by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow();
    });

    test('should throw error on square root of negative', () => {
      expect(() => calculator.squareRoot(-1)).toThrow();
    });

    test('should throw error on modulo by zero', () => {
      expect(() => calculator.modulo(10, 0)).toThrow();
    });
  });
});
