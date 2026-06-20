# 🚀 TypeScript Complete Guide (Zero to Hero)

A complete, detailed reference for learning and using TypeScript — from installation to advanced types.

---

## Table of Contents

1. [What is TypeScript](#1-what-is-typescript)
2. [Why JavaScript Alone Is Not Enough](#2-why-javascript-alone-is-not-enough)
3. [Installation & Setup](#3-installation--setup)
4. [Understanding tsconfig.json](#4-understanding-tsconfigjson)
5. [Recommended Project Structure](#5-recommended-project-structure)
6. [Compiling & Running TypeScript](#6-compiling--running-typescript)
7. [Core Types](#7-core-types)
8. [Arrays & Tuples](#8-arrays--tuples)
9. [Objects & Type Aliases](#9-objects--type-aliases)
10. [Interfaces](#10-interfaces)
11. [Interface vs Type Alias](#11-interface-vs-type-alias)
12. [Union & Intersection Types](#12-union--intersection-types)
13. [Literal Types](#13-literal-types)
14. [Functions in TypeScript](#14-functions-in-typescript)
15. [Enums](#15-enums)
16. [Classes & OOP in TypeScript](#16-classes--oop-in-typescript)
17. [Generics](#17-generics)
18. [Type Narrowing & Type Guards](#18-type-narrowing--type-guards)
19. [Utility Types](#19-utility-types)
20. [Advanced Types](#20-advanced-types)
21. [Modules](#21-modules)
22. [Working with the DOM](#22-working-with-the-dom)
23. [Common Errors & How to Fix Them](#23-common-errors--how-to-fix-them)
24. [Best Practices](#24-best-practices)
25. [Why Companies Use TypeScript](#25-why-companies-use-typescript)
26. [Final Summary](#26-final-summary)

---

## 1. What is TypeScript?

TypeScript is a **superset of JavaScript** developed and maintained by **Microsoft**.

> Superset means: TypeScript = JavaScript + extra features (static types, interfaces, generics, etc.)

Key facts:

- Every valid JavaScript file is also valid TypeScript.
- TypeScript code does **not** run directly in browsers or Node.js — it is **compiled (transpiled)** into plain JavaScript first.
- The TypeScript compiler is called `tsc`.
- File extension: `.ts` (or `.tsx` for React/JSX files).

```
TypeScript (.ts)  →  tsc (compiler)  →  JavaScript (.js)  →  Runs in browser/Node
```

---

## 2. Why JavaScript Alone Is Not Enough?

JavaScript is **dynamically typed** — a variable's type can change at any time, and the type is only checked **while the code is running**.

```js
let value = "Hello";
value = 10; // ✅ No error in JS, even though this is logically wrong
```

### Problems caused by this:

| Problem | Explanation |
|---|---|
| No type safety | Any variable can silently become any type |
| Hard to debug large apps | Bugs only show up at runtime, often in production |
| Runtime errors | Errors are caught by the user, not the developer |
| Poor maintainability | Hard to know what shape of data a function expects |
| Weak tooling | Editors can't reliably autocomplete or warn you |
| Team collaboration issues | Other developers don't know what a function returns or expects |

### ✅ How TypeScript Fixes This

```ts
let value: string = "Hello";
value = 10; 
// ❌ Error: Type 'number' is not assignable to type 'string'.
```

Benefits:

- ✔ Catches errors **before** running the code (compile-time, not runtime)
- ✔ Powerful autocomplete & IntelliSense in editors like VS Code
- ✔ Self-documenting code (types act like documentation)
- ✔ Easier refactoring in large codebases
- ✔ Safer collaboration in teams

---

## 3. Installation & Setup

### Step 1: Install Node.js

Download from [https://nodejs.org](https://nodejs.org)

Verify installation:

```bash
node -v
npm -v
```

### Step 2: Initialize a project

```bash
npm init -y
```

This creates a `package.json` file that tracks your project's dependencies and scripts.

### Step 3: Install TypeScript

Install it as a **dev dependency** (only needed during development, not in production):

```bash
npm install typescript --save-dev
```

Check the installed version:

```bash
npx tsc -v
```

### Step 4: Generate a TypeScript config file

```bash
npx tsc --init
```

This creates `tsconfig.json` — the file that controls how TypeScript compiles your code.

---

## 4. Understanding tsconfig.json

`tsconfig.json` tells the compiler **how** to convert `.ts` files into `.js` files.

```json
{
  "compilerOptions": {
    "target": "ES6",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

### Key options explained

| Option | Meaning |
|---|---|
| `target` | Which version of JavaScript to compile down to (e.g. `ES5`, `ES6`, `ES2020`) |
| `module` | Module system to use (`commonjs` for Node.js, `esnext` for modern bundlers) |
| `outDir` | Folder where compiled `.js` files are placed |
| `rootDir` | Folder containing your source `.ts` files |
| `strict` | Enables **all** strict type-checking rules (highly recommended) |
| `esModuleInterop` | Allows cleaner imports from CommonJS modules |
| `skipLibCheck` | Skips type-checking of `.d.ts` declaration files (faster builds) |
| `noImplicitAny` | (part of strict) Errors when a type can't be inferred and defaults to `any` |
| `strictNullChecks` | (part of strict) `null` and `undefined` are not assignable to other types unless explicitly allowed |

> 💡 `strict: true` automatically enables `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, and several other safety checks. Always keep it on.

---

## 5. Recommended Project Structure

```
project/
│
├── src/                 # Your TypeScript source code
│   ├── index.ts
│   ├── types/
│   │   └── user.ts
│   └── utils/
│       └── helpers.ts
│
├── dist/                # Compiled JavaScript output (auto-generated)
│   └── index.js
│
├── node_modules/
├── package.json
├── tsconfig.json
└── .gitignore           # Should include: node_modules, dist
```

---

## 6. Compiling & Running TypeScript

### Write code — `src/index.ts`

```ts
let user: string = "Hari";
let age: number = 20;

console.log(user, age);
```

### Compile once

```bash
npx tsc
```

### Compile automatically on every save (watch mode)

```bash
npx tsc --watch
```

### Run the compiled JavaScript

```bash
node dist/index.js
```

### Full workflow, start to finish

```bash
npm init -y
npm install typescript --save-dev
npx tsc --init
# write your code inside src/
npx tsc
node dist/index.js
```

### 💡 Optional: Run TypeScript directly (no manual compile step)

Most real projects use `ts-node` during development so you don't have to compile manually every time:

```bash
npm install ts-node --save-dev
npx ts-node src/index.ts
```

---

## 7. Core Types

### 1. `string`

```ts
let name: string = "Hari";
```

### 2. `number`

```ts
let age: number = 20;
let price: number = 99.99;
```

### 3. `boolean`

```ts
let isStudent: boolean = true;
```

### 4. `any` — disables type checking (avoid when possible)

```ts
let data: any = "Hello";
data = 10;       // ✅ allowed
data = true;     // ✅ allowed (defeats the purpose of TypeScript)
```

### 5. `unknown` — the safer alternative to `any`

```ts
let input: unknown = "Hi";

if (typeof input === "string") {
  console.log(input.toUpperCase()); // ✅ safe, only works after narrowing
}
```

> `unknown` forces you to check the type before using it. `any` does not. **Prefer `unknown` over `any`.**

### 6. `void` — used for functions that return nothing

```ts
function log(): void {
  console.log("Hello");
}
```

### 7. `never` — for functions that never return (throw errors or infinite loops)

```ts
function throwError(): never {
  throw new Error("Something went wrong");
}

function infiniteLoop(): never {
  while (true) {}
}
```

### 8. `null` and `undefined`

```ts
let a: null = null;
let b: undefined = undefined;

// With strictNullChecks, you must be explicit:
let name2: string | null = null;
```

---

## 8. Arrays & Tuples

### Arrays

```ts
let numbers: number[] = [1, 2, 3];
let names: string[] = ["Hari", "Ravi"];

// Alternative generic syntax
let scores: Array<number> = [10, 20, 30];
```

### Tuples — fixed-length arrays with known types at each position

```ts
let user: [string, number] = ["Hari", 20];

// user[0] is always a string, user[1] is always a number
```

### Readonly arrays/tuples

```ts
const point: readonly [number, number] = [10, 20];
// point[0] = 50; ❌ Error: cannot assign to readonly tuple
```

---

## 9. Objects & Type Aliases

### Inline object type

```ts
let obj: { name: string; age: number } = {
  name: "Hari",
  age: 20
};
```

### Type alias — give a type a reusable name

```ts
type User = {
  name: string;
  age: number;
  email?: string; // optional property
};

const user1: User = { name: "Hari", age: 20 };
const user2: User = { name: "Ravi", age: 22, email: "ravi@mail.com" };
```

### Readonly properties

```ts
type Point = {
  readonly x: number;
  readonly y: number;
};

const p: Point = { x: 10, y: 20 };
// p.x = 50; ❌ Error: Cannot assign to 'x' because it is read-only
```

---

## 10. Interfaces

Interfaces describe the **shape** of an object, similar to type aliases.

```ts
interface User {
  name: string;
  age: number;
  email?: string;       // optional
  readonly id: number;  // cannot be changed after creation
}

const user: User = { id: 1, name: "Hari", age: 20 };
```

### Extending interfaces

```ts
interface Person {
  name: string;
}

interface Employee extends Person {
  salary: number;
}

const emp: Employee = { name: "Hari", salary: 50000 };
```

### Interfaces with functions

```ts
interface MathOperation {
  (a: number, b: number): number;
}

const add: MathOperation = (a, b) => a + b;
```

---

## 11. Interface vs Type Alias

Both can describe object shapes, but there are differences:

| Feature | `interface` | `type` |
|---|---|---|
| Extending | `extends` keyword | `&` (intersection) |
| Declaration merging | ✅ Yes (can be re-opened and merged) | ❌ No |
| Primitives, unions, tuples | ❌ Cannot describe these | ✅ Can describe anything |
| Use for objects/classes | ✅ Preferred | ✅ Works too |

```ts
// Declaration merging only works with interface
interface Car {
  brand: string;
}
interface Car {
  year: number;
}
const myCar: Car = { brand: "Toyota", year: 2024 }; // both props required

// type can represent unions — interface cannot
type Status = "success" | "error" | "loading";
```

> 💡 **Rule of thumb:** Use `interface` for public APIs/objects/classes that might be extended. Use `type` for unions, tuples, function types, and complex compositions.

---

## 12. Union & Intersection Types

### Union (`|`) — value can be one of several types

```ts
let id: string | number;
id = 101;     // ✅
id = "A101";  // ✅
id = true;    // ❌ Error
```

### Intersection (`&`) — combines multiple types into one

```ts
type Name = { name: string };
type Age = { age: number };

type Person = Name & Age;

const p: Person = { name: "Hari", age: 20 }; // must satisfy BOTH
```

---

## 13. Literal Types

Restrict a value to specific exact values (not just a general type).

```ts
let direction: "up" | "down" | "left" | "right";
direction = "up";    // ✅
direction = "north"; // ❌ Error

type StatusCode = 200 | 404 | 500;
let response: StatusCode = 200; // ✅
```

This is extremely useful for things like API status, button variants, themes, etc.

---

## 14. Functions in TypeScript

### Typed parameters and return type

```ts
function add(a: number, b: number): number {
  return a + b;
}
```

### Optional parameters (`?`)

```ts
function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Hello"}, ${name}`;
}
```

### Default parameters

```ts
function multiply(a: number, b: number = 2): number {
  return a * b;
}
```

### Rest parameters

```ts
function sum(...nums: number[]): number {
  return nums.reduce((total, n) => total + n, 0);
}
```

### Function types

```ts
let calculate: (a: number, b: number) => number;
calculate = (x, y) => x + y;
```

### Arrow functions with types

```ts
const square = (n: number): number => n * n;
```

---

## 15. Enums

Enums let you define a set of **named constants**.

### Numeric enum (default — auto-increments from 0)

```ts
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

let move: Direction = Direction.Up;
```

### String enum (more readable, recommended for clarity)

```ts
enum Status {
  Success = "SUCCESS",
  Error = "ERROR",
  Loading = "LOADING"
}

let current: Status = Status.Success;
```

### Const enum (compiles to plain values — slightly faster, no extra JS object)

```ts
const enum Size {
  Small,
  Medium,
  Large
}
```

---

## 16. Classes & OOP in TypeScript

TypeScript adds strong typing and access control to JavaScript classes.

```ts
class Animal {
  // Access modifiers
  public name: string;      // accessible everywhere (default)
  private age: number;      // accessible only inside this class
  protected species: string; // accessible inside this class and subclasses
  readonly id: number;      // cannot be changed after assignment

  constructor(id: number, name: string, age: number, species: string) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.species = species;
  }

  makeSound(): void {
    console.log(`${this.name} makes a sound.`);
  }
}

const dog = new Animal(1, "Rex", 3, "Dog");
console.log(dog.name); // ✅ public
// console.log(dog.age); ❌ Error: 'age' is private
```

### Shorthand constructor (very common in real projects)

```ts
class Animal {
  constructor(
    public name: string,
    private age: number,
    protected species: string
  ) {}
}
```

### Inheritance

```ts
class Dog extends Animal {
  bark(): void {
    console.log(`${this.name} is barking!`);
  }
}

const d = new Dog("Rex", 3, "Dog");
d.bark();
```

### Abstract classes (cannot be instantiated directly — only extended)

```ts
abstract class Shape {
  abstract area(): number; // must be implemented by subclasses

  describe(): string {
    return `This shape has an area of ${this.area()}`;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}
```

### Implementing interfaces in a class

```ts
interface Vehicle {
  start(): void;
  stop(): void;
}

class Car implements Vehicle {
  start(): void {
    console.log("Car started");
  }
  stop(): void {
    console.log("Car stopped");
  }
}
```

---

## 17. Generics

Generics let you write **reusable, type-safe** functions, classes, and interfaces that work with multiple types instead of one fixed type.

### Generic function

```ts
function identity<T>(value: T): T {
  return value;
}

identity<string>("Hello"); // T = string
identity<number>(42);      // T = number
identity(true);            // T inferred automatically as boolean
```

### Why not just use `any`?

```ts
// ❌ Loses type information
function identityAny(value: any): any {
  return value;
}

// ✅ Keeps type information — input type === output type
function identityGeneric<T>(value: T): T {
  return value;
}
```

### Generic interfaces

```ts
interface ApiResponse<T> {
  data: T;
  success: boolean;
}

const response: ApiResponse<string[]> = {
  data: ["a", "b", "c"],
  success: true
};
```

### Generic classes

```ts
class Box<T> {
  private content: T;

  constructor(value: T) {
    this.content = value;
  }

  getContent(): T {
    return this.content;
  }
}

const numberBox = new Box<number>(123);
const stringBox = new Box<string>("hello");
```

### Generic constraints (`extends`)

```ts
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(item: T): void {
  console.log(item.length);
}

logLength("Hello");      // ✅ strings have .length
logLength([1, 2, 3]);    // ✅ arrays have .length
// logLength(42);        ❌ Error: numbers don't have .length
```

---

## 18. Type Narrowing & Type Guards

Narrowing means TypeScript figures out a more specific type based on your code logic (like `if` checks).

### `typeof` guard

```ts
function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase()); // narrowed to string
  } else {
    console.log(id.toFixed(2));    // narrowed to number
  }
}
```

### `instanceof` guard

```ts
class Cat { meow() { console.log("Meow"); } }
class Dog { bark() { console.log("Bark"); } }

function speak(animal: Cat | Dog) {
  if (animal instanceof Cat) {
    animal.meow();
  } else {
    animal.bark();
  }
}
```

### `in` operator guard

```ts
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
  if ("swim" in animal) {
    animal.swim();
  } else {
    animal.fly();
  }
}
```

### Custom type guards

```ts
type Cat = { meow: () => void };
type Dog = { bark: () => void };

function isCat(animal: Cat | Dog): animal is Cat {
  return (animal as Cat).meow !== undefined;
}
```

---

## 19. Utility Types

TypeScript ships with built-in helper types that transform existing types.

| Utility | What it does |
|---|---|
| `Partial<T>` | Makes all properties optional |
| `Required<T>` | Makes all properties required |
| `Readonly<T>` | Makes all properties readonly |
| `Pick<T, K>` | Selects a subset of properties |
| `Omit<T, K>` | Removes specific properties |
| `Record<K, T>` | Builds an object type with keys `K` and values `T` |
| `Exclude<T, U>` | Removes types from a union |
| `Extract<T, U>` | Keeps only matching types from a union |
| `ReturnType<T>` | Extracts a function's return type |

```ts
interface User {
  id: number;
  name: string;
  email: string;
}

type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string }

type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string }

type UserWithoutEmail = Omit<User, "email">;
// { id: number; name: string }

type UserMap = Record<string, User>;
// { [key: string]: User }

function getUser(): User {
  return { id: 1, name: "Hari", email: "hari@mail.com" };
}
type GetUserReturn = ReturnType<typeof getUser>; // User
```

---

## 20. Advanced Types

### `keyof` — get a union of an object's keys

```ts
interface User {
  id: number;
  name: string;
}

type UserKeys = keyof User; // "id" | "name"
```

### `typeof` — get the type of a variable

```ts
const point = { x: 10, y: 20 };
type Point = typeof point; // { x: number; y: number }
```

### Indexed access types

```ts
interface User {
  id: number;
  name: string;
}

type NameType = User["name"]; // string
```

### Mapped types

```ts
type ReadonlyUser<T> = {
  readonly [K in keyof T]: T[K];
};

type User = { id: number; name: string };
type ReadonlyUserType = ReadonlyUser<User>;
// { readonly id: number; readonly name: string }
```

### Conditional types

```ts
type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>; // "yes"
type B = IsString<number>; // "no"
```

---

## 21. Modules

TypeScript follows ES module syntax for splitting code across files.

### Exporting

```ts
// utils.ts
export function add(a: number, b: number): number {
  return a + b;
}

export const PI = 3.14159;

export default class Calculator {
  // ...
}
```

### Importing

```ts
// index.ts
import Calculator, { add, PI } from "./utils";

console.log(add(2, 3));
```

---

## 22. Working with the DOM

TypeScript understands DOM types if `"lib"` includes `"DOM"` in `tsconfig.json` (default in most setups).

```ts
const button = document.querySelector("button"); 
// type: HTMLButtonElement | null

if (button) {
  button.addEventListener("click", () => {
    console.log("Clicked!");
  });
}

// Type assertion when you're certain about the element
const input = document.getElementById("email") as HTMLInputElement;
input.value = "test@mail.com";
```

---

## 23. Common Errors & How to Fix Them

| Error | Cause | Fix |
|---|---|---|
| `Type 'X' is not assignable to type 'Y'` | Mismatched types | Check the variable's declared type |
| `Object is possibly 'null'` | `strictNullChecks` is on | Add a null check or use `!` (non-null assertion) carefully |
| `Property does not exist on type` | Accessing a field not defined in the type | Update the interface/type, or use type narrowing |
| `Cannot find module` | Missing `@types` package or wrong import path | `npm install @types/<package> --save-dev` |
| `Implicit any` | TypeScript couldn't infer a type | Add an explicit type annotation |

---

## 24. Best Practices

- ✅ Always enable `"strict": true` in `tsconfig.json`
- ✅ Prefer `unknown` over `any`
- ✅ Use `interface` for object shapes that may be extended; `type` for unions/compositions
- ✅ Use meaningful, specific types instead of broad ones (avoid `any` wherever possible)
- ✅ Leverage utility types (`Partial`, `Pick`, `Omit`) instead of duplicating types
- ✅ Use enums or literal unions for fixed sets of values instead of plain strings
- ✅ Keep types in dedicated files (e.g. `types/`) for larger projects
- ✅ Let TypeScript **infer** types when obvious — don't over-annotate every variable

```ts
// Unnecessary
let count: number = 5;

// Fine — TypeScript infers number automatically
let count = 5;
```

---

## 25. Why Companies Use TypeScript

TypeScript is the standard choice for large-scale, production JavaScript applications because it:

- Scales better across large codebases and big teams
- Reduces production bugs by catching errors at compile time
- Improves collaboration — types act as built-in documentation
- Works seamlessly with modern frameworks: **React, Next.js, Node.js, Angular, NestJS**

Companies known to use TypeScript extensively include **Microsoft, Google, Netflix, Airbnb, Slack,** and many more.

---

## 26. Final Summary

> **TypeScript = JavaScript + Static Types + Better Tooling + Scalability**

- Use **plain JavaScript** for small scripts and quick prototypes.
- Use **TypeScript** for any real-world, production, or team-based application.

### 🔥 Pro Tip

Always keep this in your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

It forces you to write safer, cleaner, more predictable code — and will make you a noticeably better developer over time.