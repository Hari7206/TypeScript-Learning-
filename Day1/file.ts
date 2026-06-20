// ======================
// TypeScript Data Types
// ======================

// 1. STRING
let userName: string = "Hari";
console.log("String:", userName);

// 2. NUMBER
let age: number = 20;
console.log("Number:", age);

// 3. BOOLEAN
let isStudent: boolean = true;
console.log("Boolean:", isStudent);

// 4. ARRAY
let fruits: string[] = ["Apple", "Banana", "Mango"];
console.log("Array:", fruits);

// Another way to write an array
let numbers: Array<number> = [10, 20, 30];
console.log("Number Array:", numbers);

// 5. TUPLE
// Fixed number of elements with fixed types
let person: [string, number] = ["Hari", 20];
console.log("Tuple:", person);

// 6. OBJECT
let user: { name: string; age: number } = {
  name: "Hari",
  age: 20,
};

console.log("Object:", user);

// 7. ANY
// Can store any type of value
let randomValue: any = "Hello";
console.log("Any (string):", randomValue);

randomValue = 123;
console.log("Any (number):", randomValue);

randomValue = true;
console.log("Any (boolean):", randomValue);

// 8. UNKNOWN
// Safer than any because we must check the type first
let value: unknown = "TypeScript";

if (typeof value === "string") {
  console.log("Unknown after type check:", value.toUpperCase());
}

// 9. VOID
// Used when a function does not return anything
function greet(name: string): void {
  console.log(`Hello, ${name}!`);
}

greet("Hari");

// 10. NEVER
// Function never finishes normally
function throwError(message: string): never {
  throw new Error(message);
}

// Uncomment to see never in action
// throwError("Something went wrong!");

// ======================
// Extra Examples
// ======================

// Union Type
let id: string | number = 101;
console.log("Union Type:", id);

id = "TS101";
console.log("Union Type:", id);

// Type Inference
let city = "Panipat"; // TypeScript automatically infers string
console.log("Inferred Type:", city);