// console.log('My name is Emmanuel');
// let, const, var
// let > reassignation(let name = "Emma", name = "John"[this is the advantage of let keyword, its also it disadvantages]), const > const age = 20([This does not allow reassignment]),
// let name =  "Pelumi" (for let we can declare a variable without assigning a value)let age; age = 12
// const gender = "";

// Conditionals
// let score = 75;
// // if
// if (score >= 70) {
//     console.log('Help me buy rice');
// };
// // else
// if (score >= 60) {
//     console.log('Help me buy rice');
// } else {
//     console.log('Help me buy beans');
// }
// // else if
// if (score >= 40 && score < 50) {
//     console.log('Help me buy rice');
// } else if (score >= 50 && score < 60) {
//     console.log('Help me buy beans');
// } else if (score >= 60 && score < 70) {
//     console.log('Help me buy yam');
// } else if (score >= 70 && score <= 100) {
//     console.log('Help me buy Yogurt');
// } else {
//     console.log('Something is wrong with your score, score should be between 0 and 100');
// };

// Js operators
// 1. assignment op (=)
// 2. comparism op (>, <, ==, ===, <=, >=) let age = "20" [age == 20 => true, age === 20 => false]
// 3. arithmetic op (+, -, *, /, %)
// 4. increamental/decremental op (++, --, +-, +*, -+, -*, +=)[for (let i = 0; i < 10; i++)]
// 5. logical op (&&, ||, !)

// // Ternary operator
// let age = 18;
// let gender = 'others';
// let isAdult = (age >= 18) ? 'You are an adult' : 'You are not an adult';
// let isGreetings = (gender === 'male') ? 'You are welcome Mr. ...' : (gender === 'female') ? 'You are welcome Ms. ...' : 'You are welcome Sir/Madam ...';
// console.log(isAdult);
// console.log(isGreetings);

// // Switch statement
// let today = 'Friday';
// switch (today) {
//     case 'Monday':
//         console.log('It is Monday');
//         break;
//     case 'Tuesday':
//         console.log('It is Tuesday');
//         break;
//     case 'Wednesday':
//         console.log('It is Wednesday');
//         break;
//     default:
//         console.log('It is not a weekday');
// }

// 7th of August, 2026
// Loops
// let users = ["Emmanuel", "John", "Mary", "Peter", "Paul"]; //array of items
// let userData = [
//   { name: "Emmanuel", age: 25 },
//   { name: "John", age: 30 },
//   { name: "Mary", age: 28 },
//   { name: "Peter", age: 35 },
//   { name: "Paul", age: 40 },
// ]; //array of objects
// 1. FOR loops
// for (let i = userData.length - 1; i >= 0; i--) {
//   console.log(
//     `${userData[i].name} is ${userData[i].age} years old ${users[i]}`,
//   );
// }
// 2.(A) WHILE loops
// let i = 1;
// while (i <= 10) {
//   console.log(i);
//   i++;
// }

// array, object, function, class, contructor,

// 21st Oct 2026
// 1. Functions
// There are two types of functions(1. es5 function. 2. es6 funtion or arrow function)
// ES5 Function
// function sum_two_nums(firstnum, secondnum) {
//   //a parameterized function is the one that takes in parameter(s)[this function is one]
//   console.log(firstnum + secondnum);
//   // the plus is use to add two or more numbers together, it can also be used to concatenate two or more strings together
// }
// function log_pi() {
//   //This is none parameterized function because it does not take in any parameter
//   console.log(Math.PI);
// }
// log_pi(); //This is a function call, it is used to call a function
// sum_two_nums(5, 200); //This is a function call, it is used to call a function(NAN not a number)
// sum_two_nums("Oluwatayese", "Emmanuel"); //This is a function call, it is used to call a function(NAN not a number)

// // ES6 Function
// const sum_two_nums_arrow = (firstnum, secondnum) => {
//   console.log(firstnum + secondnum);
// };
// const log_pi_arrow = (pi) => console.log(pi);
// log_pi_arrow(Math.PI);
// sum_two_nums_arrow(5, 200);
// sum_two_nums_arrow("Oluwatayese", "Emmanuel");

// // 22nd Oct 2026
// // 2. Arrays
// const cars = [
//   "Toyota",
//   "Honda",
//   "Nissan",
//   "Mazda",
//   "Mercedes-Benz",
//   "BMW",
//   "Audi",
//   "Volkswagen",
//   "Kia",
//   "Hyundai",
// ];
// cars.push("Tesla"); //This is used to add an item to the end of an array
// cars.push("Lexus");
// console.log(cars);
// console.log(cars.length); //This is used to get the length of an array
// cars.pop(); //This is used to remove the last item from an array
// console.log(cars);
// console.log(cars.indexOf("Mazda")); //This is used to get the index of an item in an array
// cars.splice(2, 1); //This is used to remove an item from an array, the first parameter is the index of the item to be removed, the second parameter is the number of items to be removed
// console.log(cars);
// cars.shift(); //This is used to remove the first item from an array
// console.log(cars);
// cars.unshift("Xiaomi"); //This is used to add an item to the beginning of an array
// console.log(cars);
//cars.sort(); //This is used to sort an array in ascending order
//console.log(cars);
//cars.reverse(); //This is used to sort an array in descending order
//console.log(cars);
// cars.slice(2, 5); //This is used to get a portion of an array, the first parameter is the index of the first item to be included, the second parameter is the index of the last item to be included
// console.log(cars.slice(2, 5));
//cars.filter(car => console.log(car)); //This is used to filter an array, the parameter is a callback function that returns a boolean value
// console.log(
//   cars.filter((car) => console.log(car === "Kia" || car === "Tesla")),
// ); //This is used to filter an array, the parameter is a callback function that returns a boolean value

// // 23rd oct 2026
// // Types of Arrays
// // 1. Single Dimensional Array
// const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple"];
// console.log(fruits);
// // 2. Multi Dimensional Array
// const multiDimensionalArray = [
//   ["Apple", "Banana", "Orange"],
//   ["Mango", "Pineapple", "Grapes", ["Strawberry", "Blueberry", ["Raspberry", "Blackberry"]]],
// ];
// console.log(multiDimensionalArray);

// // Structure of arrays
// // 1. Array of items
// const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];
// console.log("Array of items:", items);
// // 2. Array of objects
// const users = [
//   { name: "Emmanuel", age: 25, gender: "Male" },
//   { name: "John", age: 30, gender: "Male" },
//   { name: "Mary", age: 28, gender: "Female" },
//   { name: "Peter", age: 35, gender: "Male" },
//   { name: "Paul", age: 40, gender: "Male" },
//   { name: "Jane", age: 22, gender: "Female" },
//   { name: "John", age: 60, gender: "Male" },

// ];
// console.log("Array of objects:", users);
// console.log("User details:", users.map((user) => user.name));
// const grade = {A: 90, B: 80, C: 70, D: 60, F: 50};
// console.log("Grade thresholds:", grade);
// console.log("Grade A threshold:", grade.B);

// const userData = {
//   name: "Emmanuel",
//   age: 25,
//   gender: "Male",
//   idCard:["National ID", "Driver's License", "Voter's Card"],
// }

// 26th Oct 2026
// Array Iteration Methods(forEach(), map(), filter(), find())
// 1. forEach() method
// users.forEach((user) => { //String literal(``) is used to access the properties of an object
//   console.log(`Name: ${user.name}, Age: ${user.age}, Gender: ${user.gender}`);
// });

// 27th Oct 2026
// 2. map() method
// const userGenders = users.map((user)=> user.gender);
// console.log("User genders:", userGenders);
// // 3. filter() method
// const femaleUsers = users.filter((user) => user.name === "John");
// console.log("Female users:", femaleUsers);

// const foundUsers = users.filter((user) => user.name === "John");
// console.log("Found user:", foundUsers);
// // 4. find() method
// const userJohn = users.find((user) => user.name === "John");
// console.log("User John:", userJohn);

// 3. Objects
const student = {
  firstName: "Emmanuel",
  aggregateScore: 80,
  school: "Federal University of Technology, Akure",
}; // This is an object literal
const tools = {
  ironRod: "alloy steel",
  wire: "80mm",
  voltmeter: "digital",
  ameter: "digital",
}; // This is an object literal

// Dot notation
// console.log(person.firstName);
// console.log(person.aggregateScore);
// console.log(person.school);

// Bracket notation
// console.log(tools[`ironRod`]);
// console.log(tools["wire"]);
// console.log(tools["voltmeter"]);
// console.log(tools["ameter"]);

// 28th Oct 2026
// Adding new properties to an object
//1. Dot notation
student.department = "Computer Science"; // This is used to add a new property to an object
student.matriNumber = "FUTA/2026/12345";
student.level = "400L";
//single threaded language, it can only execute one command at a time, it is also synchronous in nature
// console.log(student);
//2. Bracket notation
student["email"] = "emmanuel@futa.edu.ng";
student["blackbook"] = false; //boolean
student["age"] = 20;
student["subjects"] = ["MTS401", "CSC403", "EMT309"];
// console.log(student);
// Deleting properties from an object
//1. Dot notation
// delete student.age;
// console.log(student);
//2. Bracket notation
// delete student["blackbook"];
// console.log(student);

// const car = {};
// car.name = "Toyota";
// car.model = "Camry";
// car.year = 2020;
// console.log(car)
// console.log(typeof car) //object

// 29th Oct 2026
// Object methods
// student.greet = function () {
//   console.log(
//     `Hello, my name is ${this.firstName}, I'm a student of ${this.school} studying ${this.department} with the following subjects: ${this.subjects.join(", ")}. My matric number is ${this.matriNumber} and I'm currently in ${this.level} and finally I'm ${this.age} years old`,
//   );
// };
// student.greet(); // Output: Hello, my name is Emmanuel
// console.log(student);

// // object key methods
// const personKeys = Object.keys(student); // This is used to get the keys of an object
// console.log("Person keys:", personKeys);

// Nested objects and arrays of objects
const university = {
  name: "Federal University of Technology, Akure",
  location: {
    city: "Akure",
    state: "Ondo",
    country: {
      name: "Nigeria",
      countrycode: "NG",
      continent: "Africa",
      currency: "Naira",
      phonecode: "+234",
    },
  },

  departments: [
    {
      name: "Computer Science",
      head: "Dr. Smith",
    },
    {
      name: "Mathematics",
      head: "Prof. Johnson",
    },
  ],
};

// // console.log(university);
// // console.log(university.location.country.name);
// // university.departments.forEach((dept) =>
// //   console.log(`Department: ${dept.name}, Head: ${dept.head}`),
// // );

// // 4th Nov 2026
// // A. Destructuring (This is used to extract values from an object or an array and assign them to variables)
// //1. Object destructuring
// const users = [
//   { id: 1, name: "Alice", role: "registrar", email: "alice@futa.edu.ng" },
//   { id: 2, name: "Bob", role: "student", email: "bob@futa.edu.ng" },
//   { id: 3, name: "Charlie", role: "student", email: "charlie@futa.edu.ng" },
// ];
// console.log(users);
// const userProfiles = users[0];
// console.log(userProfiles);
// const { id, name, role, email } = userProfiles;
// console.log(`ID: ${id}, Name: ${name}, Role: ${role}, Email: ${email}`);

// // 2. Array destructuring
// const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple"];
// const [firstFruit, secondFruit, thirdFruit] = fruits;
// console.log(
//   `First Fruit: ${firstFruit}, Second Fruit: ${secondFruit}, Third Fruit: ${thirdFruit}`,
// );

// // 3. Nested destructuring
console.log(university);
const {
  name: uniName,
  location: {
    city,
    state,
    country: { continent, currency, phonecode, countrycode, name: countryName },
  },
  departments: [
    { name: dept1Name, head: dept1Head },
    { name: dept2Name, head: dept2Head },
  ],
} = university;
console.log(
  uniName,
  city,
  state,
  continent,
  currency,
  phonecode,
  countrycode,
  countryName,
  dept1Name,
  dept1Head,
  dept2Name,
  dept2Head,
);

// console.log(
//   university.name,
//   university.location.city,
//   university.location.state,
//   university.location.country.name,
//   university.location.country.countrycode,
//   university.location.country.continent,
//   university.location.country.currency,
//   university.location.country.phonecode,
//   university.departments[0].name,
//   university.departments[0].head,
//   university.departments[1].name,
//   university.departments[1].head,
// );
// 5th Nov 2026
// B. Spread operator (This is used to spread the elements of an array or object into a new array or object)
// 1. Spread operator with arrays
const primeNumbers = [2, 3, 5, 7, 11];
const oddNumbers = [1, 2, 3, 5, 7, 9];
const evenNumbers = [10, 12, 14, 16, 18];
console.log(primeNumbers, oddNumbers, evenNumbers);
const allNumbers = [...primeNumbers, ...oddNumbers, ...evenNumbers];
console.log("All Numbers:", allNumbers);
const [a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p] = allNumbers;
console.log(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p);

// 2. Spread operator with objects
const person = {
  firstName: "Emmanuel",
  lastName: "Oluwatayese",
  age: 25,
  gender: "Male",
  address: {
    street: "123 Main St",
    city: "Akure",
    state: "Ondo",
    country: "Nigeria",
  },
};
console.log(person);

const updatedPerson = {
  ...person.address,
  firstName: person.firstName,
  lastName: person.lastName,
  age: person.age,
  gender: person.gender,
  profile: "Software Engineer",
  bio: "I am a software engineer with 5 years of experience in web development.",
};
console.log("Updated Person:", updatedPerson);
const updatedPerson2 = {
  firstName: person.firstName,
  lastName: person.lastName,
  age: person.age,
  gender: person.gender,
  city: person.address.city,
  state: person.address.state,
  country: person.address.country,
  street: person.address.street,
  profile: "Software Engineer",
  bio: "I am a software engineer with 5 years of experience in web development.",
};
console.log("Updated Person 2:", updatedPerson2);

// Scope & closure
// 1. Scope
// Scope is the accessibility of variables, functions, and objects in some particular part of your code during runtime.
// There are two types of scope: global scope and local scope.
// Global scope is the accessibility of variables, functions, and objects in the entire code.
// Local scope is the accessibility of variables, functions, and objects in a particular part of your code.

const pi = 3.14159; // Global scope
const shape = {
  name: "Rectangle",
  width: 10,
  height: 20,
  area: function () {
    const area = this.width * this.height; // Local scope
    return area;
  },
};

console.log(shape.area()); // Output: 200

const shape2 = {
  name: "Circle",
  radius: 5, // Local scope
  area: function () {
    const area = pi * this.radius ** 2; // Local scope
    return area;
  },
};

console.log(shape2.area()); // Output: 78.53975
// const radius = 5; // Global scope
const shape3 = {
  name: "circle",
  // radius: 5,
  area: function (r) {
    console.log(r ** 2 * pi);

    const area = pi * r ** 2;
    return area;
  },
};
console.log(shape3.area(20)); // Output: 78.53975

// 2. Closure
// A closure is a function that has access to its own scope, the outer function's scope, and the global scope.
// There are two types of closure: lexical closure and dynamic closure.
// Lexical closure is a function that has access to its own scope, the outer function's scope, and the global scope.
// Dynamic closure is a function that has access to its own scope, the outer function's scope, and the global scope.

const species = "Human"; // Global scope
function outer() {
  const name = "Emmanuel"; // outer function's scope
  function inner() {
    const age = 20; // Its own scope
    console.log(
      `Hello, my name is ${name}, I am ${age} years old and I belong to ${species} species.`,
    ); // Accessing outer function's scope
  }
  return inner;
}
const myInnerFunction = outer();
myInnerFunction(); // Output: Hello, my name is Emmanuel

// practical
let count = 0; // Global scope
function increment() {
  count++; // Accessing global scope
  console.log(`Count: ${count}`);
}
increment();
increment();
increment();
increment();
increment();
increment();
increment();

// 9th of November, 2026
// Example 2 for closure
function makeCounter() {
  let count = 0;
  return {
    increment() {
      count += 1; //alternatively we can also use count++
      return count;
    },
    decrement() {
      count -= 1; // alternatively we can also use count--
      return count;
    },
    reset() {
      count = 0;
      return count;
    },
    getValue() {
      return count;
    },
  };
}

const counter1 = makeCounter();
console.log(counter1.increment());
console.log(counter1.increment());
console.log(counter1.increment());
console.log(counter1.increment());
console.log(counter1.increment());
console.log(counter1.decrement());
console.log(counter1.decrement());
console.log(counter1.getValue());
console.log(counter1.reset());

const counter2 = makeCounter();
console.log(counter2.increment());
console.log(counter2.increment());

//DOM Manipulation(Document Object Model Manipulation)
// 11th of November 2026
const html = {
  body: {
    p: "Paragraph",
    h1: "Heading 1",
    h2: "Heading 2",
    h3: "Heading 3",
    h4: "Heading 4",
    h5: "Heading 5",
    h6: "Heading 6",
    ul: [{ li: "List item 1" }, { li: "List item 2" }, { li: "List item 3" }],
  },
  head: {
    title: "Title",
    meta: "Meta",
    link: "Link",
    script: "Script",
    style: "Style",
  },
  div: {
    id: "Div",
    class: "Class",
    style: "Style",
    innerHTML: "Inner HTML",
    innerText: "Inner Text",
  },
};
console.log(html.body.p);
//Practical
document.querySelector('.btn').addEventListener('click', () => {
 document.querySelector('h1').innerText = 'This is the new headings!';
 document.querySelector('p').innerText = 'This is the new paragraph.';
 document.querySelector('div').innerText = 'This is the new div.';
});

// 13th of November 2026
// 1. querySelector
document.querySelector('main').innerText = "This is the main element"; // selector is getting HTML element "main"
document.querySelector('.container').innerText = "This is the sub-div"; // selector is getting the element class '.'
document.querySelector('#child').innerText = "This is the list child"; // selector is getging the element id '#'
document.querySelectorAll('.list').innerText = "This is the group of lists";

// 2. getElementById
document.querySelector('.btn2').addEventListener('click', () => {
  document.getElementById('parent').innerText = "The parent contents";

});


// 14th of November 2026
// 3. getElementsByClassName
document.querySelector('.btn3').addEventListener('click', () => {
  document.getElementsByClassName('list')[0].innerText = "This is the first list";
  document.getElementsByClassName('list')[1].innerText = "This is the second list";
  document.getElementsByClassName('list')[2].innerText = "This is the third list";
  document.getElementsByClassName('list')[3].innerText = "This is the fourth list";
  document.getElementsByClassName('list')[4].innerText = "This is the fifth list";
});

// .innerText, .innerHTML, .textContent, and .value
// 1. .innerText = This is used to get or set the text content of an element, it will not return the hidden text content of an element
// 2. .innerHTML = This is used to get or set the HTML content of an element, it will return the hidden text content of an element
// 3. .textContent = This is used to get or set the text content of an element, it will return the hidden text content of an element
// 4. .value = This is used to get or set the value of an input element

 // 17th of November 2026
//  1. .innerHTML
const usersData = [
  { id: 1, name: "John Doe", age: 25, email: "john.doe@example.com", gender: "Male" },
  { id: 2, name: "Jane Smith", age: 30, email: "jane.smith@example.com", gender: "Female" },
  { id: 3, name: "Bob Johnson", age: 35, email: "bob.johnson@example.com", gender: "Male" },
  { id: 4, name: "JJ Thompson", age: 35, email: "jj.thompson@example.com", gender: "Male" },
  { id: 5, name: "Alice Brown", age: 28, email: "alice.brown@example.com", gender: "Female" },
  { id: 6, name: "Mary Jane", age: 28, email: "mary.jane@example.com", gender: "Female" }
];
document.querySelector('.btn4').addEventListener('click', () => {
  document.querySelector('.main-div').innerHTML = "<h1>This is the new heading</h1><p>This is the new paragraph</p>";
  document.querySelector('.sub-div').innerHTML = `
   <table class="tb" border="1">
          <thead class="th">
            <th class="t">
              <tr class="r">
                <td class="d">S/N</td>
                <td class="d">Name</td>
                <td class="d">Age</td>
                <td class="d">Email</td>
                <td class="d">Gender</td>
              </tr>
            </th>
          </thead>
          <tbody class="td">
          ${usersData.map((user, index) =>
          ` <tr class="rr">
              <td class="dd">${index + 1}</td>
              <td class="dd">${user.name}</td>
              <td class="dd">${user.age}</td>
              <td class="dd">${user.email}</td>
              <td class="dd">${user.gender}</td>
            </tr>`
          )}
          </tbody>
        </table>
  `;

  document.querySelector('.sub-div').style.backgroundColor = "red";
  document.querySelector('.sub-div').style.display = "flex";
  document.querySelector('.sub-div').style.justifyContent = "center";
  document.querySelector('.sub-div').style.color = "white";
});

// 19th of November 2026
// .value
const form = []
let individualForm = {};
document.querySelector('.btn5').addEventListener('click', (e) => {
  e.preventDefault(); // Prevent the default form submission

  const formName = document.querySelector('.name').value;
  const formEmail = document.querySelector('.email').value;
  const formAge = document.querySelector('.age').value;
  individualForm = {
    name: formName,
    email: formEmail,
    age: formAge
  };
  form.push(individualForm);
  console.log(formName, formEmail, formAge);
  document.querySelector('.name').value = "";
  document.querySelector('.email').value = "";
  document.querySelector('.age').value = ""; 
  console.log(form);
});

//23rd Nov 2026
// 1. .style
// 2. .classList

const onBtn = document.querySelector('#btnOn');
const offBtn = document.querySelector('#btnOff');
const onImg = document.querySelector('#on');
const offImg = document.querySelector('#off');

onBtn.addEventListener('click', () => {
  onImg.classList.remove('hidden');
  offImg.classList.add('hidden');
  onBtn.classList.add('hidden');
  offBtn.classList.remove('hidden');
});
offBtn.addEventListener('click', () => {
  onImg.classList.add('hidden');
  offImg.classList.remove('hidden');
  onBtn.classList.remove('hidden');
  offBtn.classList.add('hidden');
});
// if (onImg.classList.contains('hidden')){

// }