// Assignment
// Create a Js file named intro.js and write a program that logs your name, age and favourite programming language to the console.
// then upload the file to your Github repository.


let name = "Erick Wambugu"
let age = 24
let programmingLanguage = ["Python", "JavaScript"]

function details(name, age, programmingLanguage) {
	return "My name is " + name + ", I am " + age + " years old and I know " + programmingLanguage.join(" and ") + "."
 }

console.log(name)
console.log(age)
console.log(programmingLanguage)
console.log(details(name, age, programmingLanguage))

