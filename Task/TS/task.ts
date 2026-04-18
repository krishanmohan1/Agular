function demo1(a:string, b:string="Mohan ", c?:string){
    console.log(a+b);
    console.log(a+b+c);
}

demo1("LPU ")
demo1("HTML ","CSS ","JS")


// OverLoad Program 

function overload(a:number, b:number):number;
function overload(a:string, b:string):string;
function overload(a:any,b:any):any{
    console.log(a+b);
}

overload(25,36);
overload("Krishan", " Mohan");