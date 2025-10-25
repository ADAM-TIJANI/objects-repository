//Q1. What is an object in JavaScript?
//Write your own definition in your words and give one simple code example.
console.log("An object in JavaScript is a collection of related data and functionality, stored as key–value pairs. Each key is called a property (or method if it holds a function). Objects help group information about one thing together.")
//example
const person = {
  name: "Adam",
  age: 25,
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};
console.log(person.name);
person.greet();    

//Q2. How do you create an object in JavaScript?
//Write two ways to create an object: using object literal {} and using the new Object() method.
console.log("You can create an object in two main ways in JavaScript:")
//1. Using Object Literal {}
let car = {
  make: "Toyota",
  model: "Camry",
  year: 2020
};
console.log(car);   
//2. Using the new Object() method
let bike = new Object();
bike.make = "Honda";
bike.model = "CBR500R";
bike.year = 2019;
console.log(bike);

//Q3. What are object properties?
//Create an object with at least three properties (like name, age, and country).
console.log("Object properties are the key–value pairs inside an object.")
let student = {
  name: "Alice",
  age: 22,
  country: "USA"
};
console.log(student);

//Q4. How can you access object properties?
//Show examples of dot notation and bracket notation.
console.log("You can access object properties in two main ways in JavaScript: Using Dot Notation (.) / Using Bracket Notation [ ]")
//Using Dot Notation
const result = {
  name: "Sara",
  age: 20,
  grade: "A"
};
console.log(result.name); 
console.log(result.grade);
//Using Bracket Notation
console.log(result["age"]);

//Q5. How can you change or update a property value in an object?
//Write a code example that changes one of the properties.
console.log("You can change or update a property value in an object using dot notation or bracket notation — just assign a new value to the property.")
let main = {
  name: "Adam",
  age: 25,
  country: "Sudan"
};
// Update property values
main.age = 26;             
main["country"] = "Rwanda"; 
console.log(main);

//Q6. How can you add a new property to an existing object?
//Write a short example where you add one more key and value to an existing object.
console.log("You can add a new property to an existing object by simply assigning a new key and value using dot notation or bracket notation.")
let company = {
  brand: "Toyota",
  model: "Corolla"
};
// Add a new property
company.year = 2022;             
company["color"] = "Blue";        
console.log(company);

//Q7. How can you delete a property from an object?
//Use the delete keyword and demonstrate how it works.
console.log("You can delete a property from an object using the delete keyword followed by the property name.")
let laptop = {
  brand: "Dell",
  model: "XPS 13",
  year: 2021
};
// Delete a property
delete laptop.year;             
console.log(laptop);

//Q8. What is a method in a JavaScript object?
//Create an object with one method that prints a message or returns a value.
console.log("A method in a JavaScript object is a function that belongs to that object. It defines an action the object can perform.")
let dog = {
  name: "Buddy",
  breed: "Golden Retriever",
  bark: function() {
    console.log("Woof! Woof!");
  }
};
dog.bark();

//Q9. How can you use this inside an object method?
//Write a code example that shows how this refers to the current object.
console.log("You can use the keyword this inside an object method to refer to the current object — the one that owns the method.")
let cat = {
  name: "Whiskers",
  age: 3,
  introduce: function() {
    console.log("Meow! My name is " + this.name + " and I am " + this.age + " years old.");
  }
};
cat.introduce();

//Q10. How can you loop through all properties of an object?
//Use the for...in loop to display all keys and values.
console.log("You can use a for...in loop to go through all the properties (keys) of an object and display both the keys and their values.")
let guy = {
  name: "John",
  age: 30,
  country: "Rwanda"
};
for (let key in guy) {
  console.log(key + ": " + guy[key]);
}

//Q11. How can you check if a property exists in an object?
//Use the in keyword or .hasOwnProperty() and demonstrate both.
console.log("You can check if a property exists in an object using either the in keyword or the .hasOwnProperty() method.")
let house = {
  type: "Apartment",
  rooms: 3,
  location: "City Center"
};
// Using the in keyword
console.log("rooms" in house);
console.log("price" in house); 
// Using .hasOwnProperty()
console.log(house.hasOwnProperty("type")); 
console.log(house.hasOwnProperty("garage"));

//Q12. How can you get all keys and values from an object?
//Use Object.keys() and Object.values() and print the results.
console.log("You can use Object.keys() to get all the keys and Object.values() to get all the values from an object.")
let phone = {
  brand: "Apple",
  model: "iPhone 13",
  storage: "128GB"
};
// Get all keys
let keys = Object.keys(phone);
console.log("Keys:", keys); 
// Get all values
let values = Object.values(phone);
console.log("Values:", values);

//Q13. How can you get both keys and values together from an object?
//Use Object.entries() and loop through them.
console.log("You can use Object.entries() to get both keys and values from an object.")
let tablet = {
  brand: "Samsung",
  model: "Galaxy Tab S7",
  storage: "256GB"
};
// Get all entries
let entries = Object.entries(tablet);
for (let [key, value] of entries) {
  console.log(key + ": " + value);
} 


  //Q14. How can you copy an object without changing the original one?
//Use Object.assign() and the spread operator { ...obj }. 
console.log("You can copy an object without changing the original one by using either Object.assign() or the spread operator { ...obj }.")   
let original = {
  name: "Original",
  value: 100
};
// Using Object.assign()
let copy1 = Object.assign({}, original);
copy1.value = 200; 
console.log("Original:", original);
console.log("Copy1:", copy1); 
// Using the spread operator
let copy2 = { ...original };
copy2.name = "Copy2"; 
console.log("Original:", original);
console.log("Copy2:", copy2);        

//Q15. How can you merge two or more objects together?
//Use Object.assign() or the spread operator and show examples.
console.log("You can merge two or more objects together using either Object.assign() or the spread operator (...).")
let objA = {
  a: 1,
  b: 2
};
let objB = {
  b: 3,
  c: 4
};
// Using Object.assign()
let merged1 = Object.assign({}, objA, objB);
console.log("Merged1:", merged1); 
// Using the spread operator
let merged2 = { ...objA, ...objB };
console.log("Merged2:", merged2);

//Q16. How can you freeze an object to prevent changes?
//Use Object.freeze() and demonstrate how it stops modifications.
console.log("You can freeze an object using Object.freeze() to make it immutable — meaning no new properties can be added, changed, or deleted.")
let frozenObj = {
  prop1: "value1",
  prop2: "value2"
};
Object.freeze(frozenObj);
// Attempt to modify the frozen object
frozenObj.prop1 = "newValue"; 
delete frozenObj.prop2;        
frozenObj.prop3 = "value3";    
console.log(frozenObj);

//Q17. How can you seal an object?
//Use Object.seal() and explain the difference between sealing and freezing.
console.log("You can use Object.seal() to seal an object, which means: You cannot add or delete properties. But you can still modify existing property values.")
let sealedObj = {
  propA: "A",
  propB: "B"
};
Object.seal(sealedObj);
// Attempt to modify the sealed object
sealedObj.propA = "Modified A"; 
delete sealedObj.propB;        
sealedObj.propC = "C";        
console.log(sealedObj);
// Difference: Freezing prevents any changes (no add, delete, or modify), while sealing allows modification of existing properties but prevents adding or deleting properties.


