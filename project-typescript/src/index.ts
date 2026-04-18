// Type Assertion

console.log("Hello World!");
let a: unknown = "MOhan";
console.log((a as string).length);

let b: any = "hello";
a = <boolean>true;
console.log(a);

if (a) {
  console.log("its booelan");
} else {
  console.log("not booelan");
}

let para = document.getElementById("head") as HTMLHeadElement;
// or
let para1 = <HTMLHeadElement>document.getElementById("head");

para.style.background="yellow"
