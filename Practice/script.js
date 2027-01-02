// if(true){
//     var a=12;
//     let b= 10;
//     console.log(b);

// }
// console.log(a);
// function getgrade(score){
//     if(score>= 90 && score <= 100){
//         console.log("A+");
//     }
//     else if(score >= 80 && score <= 89){
//         return "A";
//     }
//     else{
//         return "Invalid marks";
//     }
// }
// let a = getgrade('b');

// print 1 to 100 numbers

// for(let i = 1; i<= 100; i++){
//     console.log("Numbers = ",i);
// }
// while loop 
// let i = 1;
// while(i<= 100){
//     console.log(i);
//     i++;
// }
//do while loop

// let i = 1;
// do{
//     console.log("rutuja",i);
//     i++;

// }
// while(100);

// let i = 10;
// while(i>0){
//     console.log(i);
//     i--;
// }

// 1 to 20 even number using for loop

// for(let i= 1; i<=20;i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }

//multiplication table of 5 

// for(let i = 1; i<= 10; i++){
//     let mul = 5;
//     mul*= i;
//     console.log(mul);
// }
// let sum = 0;
// for (let i = 1; i<=100; i++){
    
//     sum+=i;
    
// }
// console.log(sum);




// functions

// function dance(){
//     console.log("dance");
//     console.log("dance");
//     console.log("dance");
//     console.log("dance");

// }
// dance();
// dance();


//arrow function

// let fnc = () =>{
//     console.log("Arrow function");
// }
//fnc();

// function dance(v1){
//     console.log(`${v1} naach raha hai!!!!!`);
// } 
//dance("rutuja");
// function add(v1,v2){
//     let sum = v1 + v2;
//     console.log("Addition",sum);
// }
//add(1,100);

// function rutu(){
//     return 89;
// }
//let shri = rutu();

// function abcd(val){
//     val();
// }   
// abcd(function(){
//     console.log("hello Rutuja");
// });

// higher order function

// function abcd(){
//     return function(){
//         console.log("Hellooo");
//     }
// }
//abcd()();// here we have used two para because we have called function two time

// function abcd(){
//     let a = 89;
//     return function(){
//         console.log(a);
//     }
// }
//abcd()();

// function abcd(){
//     let a = 12;
    
//     function pqrs(){
//         let b = 14;
//         console.log(a)
//         function amns(){
//             let c = 17;
//         }
//     }
// }
//abcd()();

// IIFE
// (function(){
//     console.log("Rutuja");
// })();
//abcd();
// let abcd = function (){
//     console.log("Hey");
// }
//abcd();

// let mul = (a,b) => {
//     return a*b;
    
// }

// let ans = mul(5,2);
// console.log(ans);

// arrays
// let marks = [12,34,3,4,2];
// let mark = marks[0];
// console.log(mark);
// marks[0]=99;
// marks.push(23);
// marks.pop(2);
// marks.shift();
// let shri = marks.slice(0,3);
// console.log(newarr);

let mark = [12,34,3,4,2];
// mark.reverse();
// mark.sort(function(a,b){
//     return b - a ;
//     //return a - b;
// });

// mark.forEach(function(val){
//     console.log(val);
// });

// let a = mark.map(function(val){
//     return val + 1;
// })

// let b = [1,2,3,4,5,6,7,8];
// let b1 = b.filter(function(val){
//     if(val>4) return true;
// });
// console.log(b1);


// let a = [1,2,3,4,5,6,7];
// let b = a.reduce(function(accumulator, val){
//     return accumulator + val ;

// },0);
// console.log(b);

// let arr = [10,20,30,4,90];
// let any = arr.some(function(val){
//     return val > 90;
// });
// console.log(any);

// let f =["mango","orange","banana","papaya"];
// console.log(f[1]);

// let r = [];
// r.push("mango");
// console.log(r);
// r.unshift("pineapple");
// console.log(r);


//objects
// let obj = {
//     name : "rutuja",
//     age : 21,
//     marks:97
// };
// console.log(obj.age);

// started dom manipulation
// let a = document.querySelector("h1");
// a.textContent = "rutuja loves panipurii";
// console.log(a);
// let h1 = document.createElement("h1");
// h1.textContent = "Hello Rutu";
// document.querySelector("body").prepend(h1);
// or we write document.body.prepend(h1);

// let a = document.createElement("a");
// a.href = "https://www.google.com/";

// let img = document.createElement("img");
// img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdyBsvL5Ax5JhQOMN6rCTqmmuMVpcS0EfCJ73qmXwQRg&s=10";
// //document.body.prepend(img);
// a.append(img);
// document.body.prepend(a);


// const button = document.querySelector('#toggle-btn');
// const box = document.querySelector('#info-box');

// button.addEventListener('click', () => {
//   box.classList.toggle('hidden');
// });
// let h1 = document.querySelector("h1");
// h1.style.color = "Red";
// let h1 = document.querySelector("h1");
// function dblclick(){
//     h1.style.color = "yellow";
//     h1.style.backgroundColor = "red";
// }
// h1.addEventListener("dblclick", dblclick);
// h1.removeEventListener("dblclick",dblclick);

// let input = document.querySelector("input");
// input.addEventListener("input",function(){
//     console.log("Typed!!");
// });

// let input = document.querySelector("input");
// input.addEventListener("input",function(evt){
//     if(evt.data !== null){
//         console.log(evt.data);
//     }
    
// }); // this is used to check which data has been typed over there and there data is a variable name . we can give it any name like for e.g evt etc

// let sel = document.querySelector("select");
// let device = document.querySelector("#device");
// sel.addEventListener("change",function(del){
//     // console.log(del.target.value);
//     device.textContent = `${del.target.value} device selected`;
// })



//PRACTICED SOMETHING NEW
// let h1 = document.querySelector("h1");
// window.addEventListener("keydown",function(dets){
//     if(dets.key === " "){
//         h1.textContent = "SPC";
//     }
//     else{
//         h1.textContent = dets.key;
//     }
//     //h1.textContent = dets.key;
//     // console.log(dets);

// })

// practicing to create custome btn
// let btn = document.querySelector("#btn");
// let fileinp = document.querySelector("#fileinp");
// btn.addEventListener("click", function (){
//     fileinp.click();

// });

// fileinp.addEventListener("change",function(dets){
//     // console.log(dets.target.files[0].name);
//     const file = dets.target.files[0];
//     if(file){
//         btn.textContent = file.name;
//     }

// })



// practice to create live character counter
// let inp = document.querySelector("input");
// let span = document.querySelector("span");
// let h5 = document.querySelector("h5");

// inp.addEventListener("input",function(){
//     let left = 20 - inp.value.length;
//     if (left < 0){
//         span.textContent = left;
//         span.style.color = "red";
//         h5.style.display = "block";
//         h5.style.color = "red";

//     }
//     else{
//         span.textContent = left;
//         h5.style.display = "none";
//         span.style.color = "black";

//     }
//     // console.log(inp.value.length);
// });




// practiced forms and form validations
// let nm = document.querySelector("#name");
// let form = document.querySelector("form");
// let hide = document.querySelector("#hide");

// form.addEventListener("submit",function(dets){
//     dets.preventDefault();
//     if(nm.value.length <= 2){
//         hide.style.display = "block";
//     }
//     else{
//          hide.style.display = "none";
//     }

// })


let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");
let emailError =document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");

form.addEventListener("submit",function(dets){
    dets.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    document.querySelector("#emailError").style.display = "";
    document.querySelector("#passwordError").style.display = "";

    let emailans = emailRegex.test(email.value);
    let passans = passwordRegex.test(password.value);

    let isvalid = true;

    if(!emailans){
        emailError.textContent = "Email is incorrect";
        document.querySelector("#emailError").style.display = "initial";
        isvalid = false;

    };

    if(!passans){
        passwordError.textContent = "Password is incorrect";
        document.querySelector("#passwordError").style.display = "initial";
        isvalid = false;
    };

    if(isvalid){
        document.querySelector("#resultMsg").textContent = "Evrything is correct";
    }
    else{
         document.querySelector("#resultMsg").style.display = "none";
    }



})