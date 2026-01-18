/**
 * Calculator Application Entry Point
 * Demonstrates basic calculator usage
 */

import { Calculator } from './calculator';

function main(): void {
  const calculator = new Calculator();

  console.log('=== TypeScript Calculator Application ===\n');

  // Basic arithmetic operations
  console.log('Basic Operations:');
  console.log(`5 + 3 = ${calculator.add(5, 3)}`);
  console.log(`10 - 4 = ${calculator.subtract(10, 4)}`);
  console.log(`7 × 8 = ${calculator.multiply(7, 8)}`);
  console.log(`20 ÷ 4 = ${calculator.divide(20, 4)}`);

  console.log('\nAdvanced Operations:');
  console.log(`2 ^ 8 = ${calculator.power(2, 8)}`);
  console.log(`17 % 5 = ${calculator.modulo(17, 5)}`);
  console.log(`√16 = ${calculator.squareRoot(16)}`);
  console.log(`|−42| = ${calculator.absolute(-42)}`);

  console.log('\nRounding:');
  console.log(`π rounded to 2 decimals = ${calculator.round(Math.PI, 2)}`);

  // Demonstrate error handling
  console.log('\nError Handling:');
  try {
    calculator.divide(10, 0);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`Error: ${error.message}`);
    }
  }

  try {
    calculator.squareRoot(-9);
  } catch (error) {
    if (error instanceof Error) {
      console.log(`Error: ${error.message}`);
    }
  }
}

main();
