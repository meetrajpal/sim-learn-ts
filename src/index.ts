// let username = "meet";
// console.log(username);

// username = "rajpal";
// username = 45;

// tuple
// let arr: [number, string, string, number] = [1, "2", "3", 4];

// object types
// let user: { username: string; age?: number };

// user = {
//   username: "meet",
// };

// interface HasEmail {
//   name: string;
//   email: string;
// }

// interface HasPhone {
//   name: string;
//   phone: number;
// }

// union type example
// let obj1: HasPhone | HasEmail;
// obj1 = {
//   name: "xyz",
//   phone: 1234,
//   email: "abc",
// };
// obj1.

// intersection type example
// let obj2: HasPhone & HasEmail;
// obj2 = {
//   name: "xyz",
//   phone: 1234,
//   email: "abc",
// };

// ======================= function overloading =======================

// function contact(method: "email", ...people: HasEmail[]): void;
// function contact(method: "phone", ...people: HasPhone[]): void;

// function contact(
//   method: "email" | "phone",
//   ...people: HasEmail[] | HasPhone[]
// ) {
//   if (method === "email") {
//     console.log("sending email");
//   } else {
//     console.log("sending text message");
//   }
// }

// contact("email", { name: "abc", email: "" });
// contact("phone", { name: "xyz", phone: 134 });
// // contact("email", { name: "abc", phone: 134 }); // error

// ============================ type alias ============================
// type myType = HasEmail | HasPhone;

// let user: myType;

// if (Math.random() > 0.5) {
//   user = { name: "a", phone: 234 };
// } else {
//   user = { name: "a", email: "a@test.com" };
// }

// if ("phone" in user) {
//   console.log(user.phone);
// } else {
//   console.log(user.email);
// }

// ======================= function interfaces =======================

//simple function types
// function addFnTest(a: number, b: number): number {
//   return a + b;
// }

// interface SimpleMathOp {
//   (n1: number, n2: number): number;
// }

// let addFn: SimpleMathOp = (a, b) => {
//   return a + b;
// };

// let subFn: SimpleMathOp = function (a, b) {
//   return a - b;
// };

// ======================= index signature for interfaces =======================

// interface Obj {
//   [name: string]: {
//     code: number;
//     phone: number;
//   };
// }

// let myVar: Obj = {};
// myVar["xyz"] = { code: 1, phone: 2 };

// // console.log(arr);

// interface MyArr {
//   [index: number]: string;
// }

// let arr: MyArr = [];

// arr[0] = "abc";

// ============================ generics ============================

// interface User {
//   uid: number;
//   name: string;
// }

// interface Product {
//   pid: number;
//   name: string;
// }

// interface HasPhone {
//   name: string;
//   phone: number;
// }

// interface ApiResponse<T extends User | Product> {
//   data: T;
//   success: boolean;
// }

// const userResponse: ApiResponse<User> = {
//   data: { uid: 1, name: "John" },
//   success: true,
// };

// const productResponse: ApiResponse<Product> = {
//   data: { pid: 1, name: "Keyboard" },
//   success: true,
// };

// const contactResponse: ApiResponse<HasPhone> = {
//   data: { phone: 1, name: "Keyboard" },
//   success: true,
// };

// ============================ any / unknown ============================

// let a: any;
// a = 123;
// a = "abc";
// a.splice(1, 2);
// a.abc;

// let b: unknown;
// b = 123;

// b.splice(1, 2);

// if (b instanceof Array) {
//   b.splice(1, 2);
// }

// ============================ type guards ============================

// interface HasEmail {
//   name: string;
//   email: string;
// }

// interface HasPhone {
//   name: string;
//   phone: number;
// }

// let obj1: HasPhone | HasEmail;
// obj1 = {
//   name: "xyz",
//   email: "abc",
// };

// function isPhone<T>(arg: T): arg is T {
//   return (arg as HasPhone).phone !== undefined;
// }

// function isDefined<T>(arg: T | undefined): arg is T {
//   return arg !== undefined;
// }

// =========================== mapping keys adv. ============================

// interface Name {
//   name: string;
// }

// interface HasEmail extends Name {
//   email: string;
// }

// interface HasPhone extends Name {
//   phone: number;
// }

// interface CommMethods {
//   phone: HasPhone;
//   email: HasEmail;
//   fax: { fax: number };
//   skype: { skypeMail: string };
// }

// function contact<K extends keyof CommMethods>(
//   method: K,
//   ...people: CommMethods[K][]
// ): void {
//   console.log(method);
//   console.log(people);
// }

// contact("email", { name: "abc", email: "xyz" });
// contact("phone", { name: "xyz", phone: 134 });
// contact("fax", { fax: 134 });
// contact("skype", { skypeMail: "abc" });

// =========================== typeof adv. ============================

// const user = {
//   id: 1,
//   name: "John",
// };

// type User = typeof user;

// ====================== conditional type & infer adv. =======================

// type ElementType<T> = T extends (infer U)[] ? U : T;

// type A = ElementType<string[]>; // string
// type B = ElementType<number[]>; // number
// type C = ElementType<boolean>; // boolean

// type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// function greet() {
//   return "hello";
// }

// type Result = MyReturnType<typeof greet>;

function identity<T>(arg: T): T {
  return arg;
}

function wrapInArray<T>(arg: T): T[] {
  return [arg];
}

function makePair<T, U>(arg1: T, arg2: U): [T, U] {
  return [arg1, arg2];
}

const a = identity<string>("hello"); // string
const b = identity(123); // number

const c = wrapInArray(5); // number[]
const d = wrapInArray("hi"); // string[]

const e = makePair("age", 25); // Result type: [string, number]

function logLength<T extends { length: number }>(arg: T): number {
  return arg.length;
}

function merge<T, U>(obj1: T, obj2: U): T & U {
  return Object.assign({}, obj1, obj2);
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

function setProperty<T, K extends keyof T>(obj: T, key: K, val: T[K]): T[K] {
  return (obj[key] = val);
}

const user = { name: "John", age: 30 };

getProperty(user, "name"); // string
getProperty(user, "age"); // number

const obj = merge({ name: "John" }, { age: 30 }); // { name: string; age: number }

function doubleIfNumber<t extends number | { value: number }>(arg: t): number {
  return typeof arg === "number" ? arg * 2 : arg.value * 2;
}

// Takes an object type T

// Takes a subset of keys K extends keyof T

// Returns a new type with only those keys

type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

type MyReadonly<T> = {
  readonly [P in keyof T]: T[P];
};

type User = { name: string; age: number; email: string };
type NameOnly = MyPick<User, "name" | "age">; // { name: string }
type p = MyReadonly<User>;
