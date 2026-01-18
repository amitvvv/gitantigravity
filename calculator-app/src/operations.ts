/**
 * Mathematical operations module
 * Provides basic arithmetic operations with proper error handling
 */

export class InvalidOperationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidOperationError';
  }
}

/**
 * Adds two numbers
 * @param a - First number
 * @param b - Second number
 * @returns Sum of a and b
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * Subtracts two numbers
 * @param a - First number (minuend)
 * @param b - Second number (subtrahend)
 * @returns Difference of a and b
 */
export function subtract(a: number, b: number): number {
  return a - b;
}

/**
 * Multiplies two numbers
 * @param a - First number
 * @param b - Second number
 * @returns Product of a and b
 */
export function multiply(a: number, b: number): number {
  return a * b;
}

/**
 * Divides two numbers
 * @param a - First number (dividend)
 * @param b - Second number (divisor)
 * @returns Quotient of a and b
 * @throws InvalidOperationError if b is zero
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new InvalidOperationError('Division by zero is not allowed');
  }
  return a / b;
}

/**
 * Calculates the power of a number
 * @param base - The base number
 * @param exponent - The exponent
 * @returns base raised to the power of exponent
 */
export function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

/**
 * Calculates the modulo operation
 * @param a - First number (dividend)
 * @param b - Second number (divisor)
 * @returns Remainder of a divided by b
 * @throws InvalidOperationError if b is zero
 */
export function modulo(a: number, b: number): number {
  if (b === 0) {
    throw new InvalidOperationError('Modulo by zero is not allowed');
  }
  return a % b;
}

/**
 * Calculates the square root of a number
 * @param a - The number
 * @returns Square root of a
 * @throws InvalidOperationError if a is negative
 */
export function squareRoot(a: number): number {
  if (a < 0) {
    throw new InvalidOperationError('Square root of negative number is not allowed');
  }
  return Math.sqrt(a);
}
