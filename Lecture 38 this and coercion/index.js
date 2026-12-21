//"use strict"

//name1 = "hello"
//console.log(name1);



//let student = {
//    name : "ayaan",
//    printName : function(){
//        console.log("hii,",this.name);
//        
//    }
//
//}
//let result = student.printName;
//result();
//
//let student2 = {
//    name : "pritam",
//    printName : student.printName
//
//}

//student2.printName

//let product = {
//    name : "Iphone",
//    printName : () => {
//        console.log(this.name);
//        
//    }
//}
//product.printName()


//let product = {
//    name : "Iphone",
//    printName : function () {
//
//    const print = () => {
//        console.log(this.name);
//    }  
//    print()  
//    }
//}
//product.printName()

//var name = "something"
//let product = {
//    name : "Iphone",
//   printName : () => {
//        console.log(this.name);
//        
//    }
//}
//product.printName()

//function fun4() {
//    let name = "something"
//    let product = {
//        name: "Iphone",
//        printName: () => {
//            console.log(this.name);
//
//        }
//    }
//    product.printName()
//}
//
//fun4()

//var name = "something"
//function fun4() {
//    let product = {
//        name: "Iphone",
//        printName: function() {
//            const print = () => {
//            console.log(this.name);
//            }
//            print()
//        }
//    }
//    product.printName()
//}
//
//fun4()

let nestedFunction = {
    name : "Something",
fun : function () {
let name = "something"

    let product = {
        name: "Iphone",
        printName: function() {
            const print = () => {
            console.log(this.name);
            }
            print()
        }
    }
    product.printName()
}
}
nestedFunction.fun()


//function fun1(){
//
//    let name = "Fariha"
//
//    function fun2(){
//        console.log(name);
//
//    }
//    return fun2;
//}
//
//let result2 = fun1()
//
//result2()

//console.log(this);
//
//console.log(global === this);
//console.log(global === globalThis);

//var a = 7;
//
//console.log(this.a);
//
//function fun1(){
//    console.log("function executed",this);
//
//}
//fun1()