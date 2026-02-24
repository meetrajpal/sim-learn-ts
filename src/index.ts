// let username = "meet";
// console.log(username);

// username = "rajpal";
// username = 45;

interface HasEmail {
  name: string;
  email: string;
}

interface HasPhone {
  name: string;
  phone: number;
}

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
