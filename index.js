for(let p = 1; p <= 20; p++){
    console.log(p);
}

// num2 
let i = 0;
while(i <= 20){
    console.log(i);
    i += 2;
}

// num3
const fruits = ["Apple", "Orange", "Banana", "Mango", "Pineapple"];
for(let i = 0; i <= fruits.length; i++){
    console.log(fruits[i])
}

// num4
const state =["Delta", "Abia", "Jingawa", "Benue", "Awka", "Akwaibom", "Nasarawa"];
 console.log(state);
 console.log("The total number of states is: " + state.length);


// num5 
const students = {
    firstName: "David",
    lastName: "Michael",
    age: 22,
    course: "Computer Science"
}
console.log(`My name is ${students.firstName} ${students.lastName}. I am ${students.age} years old and i study ${students.course}`);


// num6
const age = 67;
if(age < 18){
    console.log("Too young");
}
else if(age >= 18 && age <= 30){
    console.log("You can register");
}
else{
    console.log("Registration closed")
}


// num7
let userName = "";
let password = ""
if(userName == "" && password == ""){
    console.log("Password and Username are required")
}
else{
    console.log("Login Succesfull")
}


// num8
let score = 80;
let result = (score >= 50) ? "pass" : "Fail"
console.log(result)


//num9
let hasID = true;
let hasTicket = false;
let verify = hasID && hasTicket ? "YTou may enter" : "Access denied"
console.log(verify)


//num10
const stdns = ["David", "sarah", "John", "Mary", "Peter"]
for(let i = 0; i < stdns.length; i++){
    console.log(stdns[i]) 
    if(stdns[i] == "John"){
        console.log("John is present")
    } else {
        console.log(`${stdns[i]} is here`)
    }
}

// num11
let scre = 60;
if(scre > 70){
    console.log("EXcellent")
} else if(scre >= 60 && scre < 69){
    console.log("Very Good")
} else if(scre >= 50 && scre < 59){
    console.log("Pass")
} else if(scre < 50){
    console.log("Fail")
} else{
    console.log("")
}