# Calculator App

A professional TypeScript-based calculator application built with industry-standard best practices.

## Features

- Basic arithmetic operations (addition, subtraction, multiplication, division)
- Error handling and input validation
- Comprehensive test coverage
- Type-safe implementation
- Well-documented code

## Installation

```bash
npm install
```

## Development

```bash
# Start development server with ts-node
npm run dev

# Build the project
npm run build

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
src/
├── calculator.ts      # Core calculator logic
├── operations.ts      # Mathematical operations
└── index.ts          # Application entry point

__tests__/
├── calculator.test.ts
└── operations.test.ts
```

## Usage

```typescript
import { Calculator } from './calculator';

const calc = new Calculator();
console.log(calc.add(5, 3));        // 8
console.log(calc.subtract(10, 4));  // 6
console.log(calc.multiply(7, 8));   // 56
console.log(calc.divide(20, 4));    // 5
```

## License

MIT
