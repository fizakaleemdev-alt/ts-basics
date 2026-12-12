// 1. Basic Types
let naam: string = "Fiza Kaleem";
let umar: number = 20;
let passHai: boolean = true;

// 2. Array
let numbers: number[] = [1, 2, 3, 4];
let naams: string[] = ["Fiza", "Ali", "Sara"];

// 3. User Interface
interface User {
  id: number;
  naam: string;
  email: string;
  umar?: number;
}
let user1: User = { id: 1, naam: "Fiza", email: "fiza@gmail.com" };

// 4. Type
type Student = { naam: string; umar: number };
let s1: Student = { naam: "Fiza", umar: 20 };

// 5. Union Type - Status
type Status = "pass" | "fail" | "pending";
let result: Status = "pass";

// 6. Function
function jorro(a: number, b: number): number {
  return a + b;
}

// 7. Filter products by price
type Product = { naam: string; price: number };
function filterByPrice(products: Product[], maxPrice: number): Product[] {
  return products.filter((p) => p.price <= maxPrice);
}
let products: Product[] = [
  { naam: "Laptop", price: 100000 },
  { naam: "Mouse", price: 2000 },
  { naam: "Keyboard", price: 5000 },
];
console.log(filterByPrice(products, 5000));

// 8. Promise<string>
function getNaam(): Promise<string> {
  return Promise.resolve("Fiza");
}
getNaam().then((n) => console.log(n));

// 9. Generics
function pehla<T>(arr: T[]): T {
  return arr[0];
}
console.log(pehla([10, 20, 30]));

// 10. Pick
type FullUser = { id: number; naam: string; email: string };
type ChotaUser = Pick<FullUser, "naam" | "email">;
let chota: ChotaUser = { naam: "Fiza", email: "fiza@gmail.com" };

console.log(jorro(5, 10));
console.log(user1);