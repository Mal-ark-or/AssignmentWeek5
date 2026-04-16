// Q1

const myName = "Joseph";
let age = "24";
let isStudent = "true";

console.log(myName);
console.log(age);
console.log(isStudent);

//Q2

const multiply = (a, b) => {
  return a * b;
};
console.log(multiply(5, 3));

//Q3

function greetUser(myName) {
  return "Welcome to TechCrush, " + myName + "!";
}
console.log(greetUser(myName));

//Q4

const fruits = ["mango",  "orange", "banana" ];
const addFruits = fruits.push("pineapple");
const removeFruits =  fruits.shift();

 console.log(addFruits);
 console.log(removeFruits);
 console.log(fruits.length);

 //Q5

 const numbers = [3, 6, 9, 12, 15];

 const doubledNumber = numbers.map(function(num) {
    return num * 2;
 });

 console.log(doubledNumber);

 //Q6
 const myProfile = {
    name = Joseph,
    age = 25,
    country = Nigeria,
    hobby = singing,
 }

 function displayProfile(person) {
    console.log(`${person.name} is ${person.age} year old, 
        lives in ${person.country}, and enjoys ${person.hobby}.`);
 };

 
  //Q7

function formatName(firstName, lastName) {
    const trimFirst = firstName.trim();
    const trimLast = lastName.trim();

    return trimLast, + " " + trimFirst;


};

//Q8

function gradeScore(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    }else if (score >+ 70) {
        return "c"
    }else if (score >= 60) {
        return "D";
    }else if (score >= 50) {
        return "E";
    }else (score < 50) {
        return "F"
    }

}


console.log(gradeScore(85));
console.log(gradeScore(62));
console.log(gradeScore(45));
console.log(gradeScore(30));


//Q9
