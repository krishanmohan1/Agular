function user<T>(a: T): T {
  return a;
}

let userData = user<string>("hello");
let userData1 = user<number>(45);
let userData2= user<boolean>(true);
let userData3 = user<null>(null);

// multiple generics

function Person<T,L>(name:T,age:L):[T,L]{
    return [name, age];
}

let p1 = Person<string,number>("hello",13);


// create the function with genric type which is having 3 parameter and all the parameter are of the generics only and console all the parameter

function mohan<T,L,K>(a:T,b:L,c:K){
    console.log(a)
    console.log(b)
    console.log(c)
}

mohan<string,number,boolean>("krishan",21,true);


// generics With Interface 

interface User<T>{
    userName:T;
    age:number;
    gender:string;
}

let user1:User<string>= {
    userName:"Mohan",
    age:22,
    gender:"male"
}

let user2:User<number>={
    userName:101,
    age:22,
    gender:"male"
}

// Create the multiple type with help of generics in interface and pass t type to the property some property must be optional and property should const we should not modify those property

interface exam<T>{
    readonly date:T;
    name:string,
    subject:string,
    total?:number
}

let phyExam:exam<number> ={
    date:25,
    name:"physics",
    subject:"Hard",
}

console.log(phyExam)




// 1. Base Generic Interface
interface IRepository<T> {
  getAll(): T[];
  getById(id: number): T;
}

// 2. Extended Generic Interface
// Note how <T> is passed from IService to IRepository
interface IService<T> extends IRepository<T> {
  save(item: T): void;
  remove(id: number): void;
}

// 3. Using the Extended Interface
class UserDataService implements IService<string> {
  private data: string[] = [];

  getAll(): string[] {
    return this.data;
  }

  getById(index: number): string {
    return this.data[index];
  }

  save(user: string): void {
    this.data.push(user);
  }

  remove(index: number): void {
    this.data.splice(index, 1);
  }
}

// Execution
const service = new UserDataService();
service.save("Alex");
console.log(service.getAll()); // Output: ["Alex"]



// generics With Class

class Laptop<T>{
    mode:T;
    constructor(mode:T){
        this.mode=mode;
    }
}

let lapTop1=new Laptop<string>("Lenovo");
console.log(lapTop1)

// create the class with generics type and try to multiple for the genrics placeholder

class one<T> {
    
}