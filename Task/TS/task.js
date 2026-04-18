"use strict";
function demo1(a, b = "Mohan", c) {
    console.log(a + b);
    console.log(a + b + c);
}
demo1("LPU ");
demo1("HTML ", "CSS ", "JS");
function overload(a, b) {
    console.log(a + b);
}
overload(25, 36);
overload("Krishan", " Mohan");
