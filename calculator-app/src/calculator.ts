/**
 * Calculator class providing a user-friendly interface for mathematical operations
 * Maintains state and provides chainable operations
 */

import * as operations from './operations';

export class Calculator {
  private currentValue: number = 0;

  /**
   * Resets the calculator to its initial state
   */
  public reset(): void {
    this.currentValue = 0;
  }

  /**
   * Gets the current value displayed on the calculator
   */
  public getValue(): number {
    return this.currentValue;
  }

  /**
   * Adds two numbers
   * @param a - First number
   * @param b - Second number
   * @returns The sum
   */
  public add(a: number, b: number): number {
    return operations.add(a, b);
  }

  /**
   * Subtracts two numbers
   * @param a - First number
   * @param b - Second number
   * @returns The difference
   */
  public subtract(a: number, b: number): number {
    return operations.subtract(a, b);
  }

  /**
   * Multiplies two numbers
   * @param a - First number
   * @param b - Second number
   * @returns The product
   */
  public multiply(a: number, b: number): number {
    return operations.multiply(a, b);
  }

  /**
   * Divides two numbers
   * @param a - First number
   * @param b - Second number
   * @returns The quotient
   * @throws InvalidOperationError if dividing by zero
   */
  public divide(a: number, b: number): number {
    return operations.divide(a, b);
  }

  /**
   * Calculates the power operation
   * @param base - The base number
   * @param exponent - The exponent
   * @returns base^exponent
   */
  public power(base: number, exponent: number): number {
    return operations.power(base, exponent);
  }

  /**
   * Calculates the modulo operation
   * @param a - First number
   * @param b - Second number
   * @returns The remainder
   * @throws InvalidOperationError if modulo by zero
   */
  public modulo(a: number, b: number): number {
    return operations.modulo(a, b);
  }

  /**
   * Calculates the square root
   * @param a - The number
   * @returns The square root
   * @throws InvalidOperationError if negative number
   */
  public squareRoot(a: number): number {
    return operations.squareRoot(a);
  }

  /**
   * Calculates the absolute value
   * @param a - The number
   * @returns The absolute value
   */
  public absolute(a: number): number {
    return Math.abs(a);
  }

  /**
   * Rounds a number to a specified number of decimal places
   * @param value - The number to round
   * @param decimalPlaces - Number of decimal places (default: 0)
   * @returns The rounded number
   */
  public round(value: number, decimalPlaces: number = 0): number {
    const multiplier = Math.pow(10, decimalPlaces);
    return Math.round(value * multiplier) / multiplier;
  }
}
