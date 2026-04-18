"use strict";
function user(a) {
    return a;
}
let userData = user("hello");
let userData1 = user(45);
let userData2 = user(true);
let userData3 = user(null);
// multiple generics
function Person(name, age) {
    return [name, age];
}
let p1 = Person("hello", 13);
// create the function with genric type which is having 3 parameter and all the parameter are of the generics only and console all the parameter
function mohan(a, b, c) {
    console.log(a);
    console.log(b);
    console.log(c);
}
mohan("krishan", 21, true);
let user1 = {
    userName: "Mohan",
    age: 22,
    gender: "male"
};
let user2 = {
    userName: 101,
    age: 22,
    gender: "male"
};
let phyExam = {
    date: 25,
    name: "physics",
    subject: "Hard",
};
console.log(phyExam);
// 3. Using the Extended Interface
class UserDataService {
    data = [];
    getAll() {
        return this.data;
    }
    getById(index) {
        return this.data[index];
    }
    save(user) {
        this.data.push(user);
    }
    remove(index) {
        this.data.splice(index, 1);
    }
}
// Execution
const service = new UserDataService();
service.save("Alex");
console.log(service.getAll()); // Output: ["Alex"]
// generics With Class
class Laptop {
    mode;
    constructor(mode) {
        this.mode = mode;
    }
}
let lapTop1 = new Laptop("Lenovo");
console.log(lapTop1);
