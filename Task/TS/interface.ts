// 1.
interface Person {
  name: string;
  age: number;
}

let obj: Person = {
  name: "Krishan",
  age: 21,
};

// 2.
type status = "active" | "inactive";
// let status1:status="noactive"

// 3.
interface Car {
  brand: string;
  model: number;
}

let obj1: Car = {
  brand: "BMW",
  model: 2026,
};

let obj2: Car = {
  brand: "LAMBORGHINI",
  model: 2025,
};

// 4.

type desi = "admin" | "user";
interface UserDeta {
  name: string;
  role: desi;
}

let user1:UserDeta = {
  name: "Nitish",
  role: "admin",
};

// 5
type cate="primary"|"secondary";
interface button{
    text:cate,
}

// 6
type statusDetail="pending" | "completed"
interface Order{
    id:number;
    status:statusDetail;
}

