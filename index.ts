// 1. Basic Types
let naam: string = "Fiza Kaleem";
let umar: number = 20;
let passHai: boolean = true;

// 2. Array
let numbers: number[] = [1, 2, 3, 4];
let naams: string[] = ["Fiza", "Ali", "Sara"];

// 3. Object + Type + Interface
type Student = {
  naam: string;
  umar: number;
  phone?: string; // Optional
}

let s1: Student = { naam: "Fiza", umar: 20 };

// 4. Union Type
type Status = "pass" | "fail" | "pending";
let result: Status = "pass";

// 5. Function with params + return type
function jorro(a: number, b: number): number {
  return a + b;
}

// 6. Filter products by price
type Product = {
  naam: string;
  price: number;
}

function filterByPrice(products: Product[], maxPrice: number): Product[] {
  return products.filter((p) => p.price <= maxPrice);
}

// 7. Promise
function getNaam(): Promise<string> {
  return Promise.resolve("Fiza");
}

console.log(jorro(5, 10));