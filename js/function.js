// ==================================================
// ===================== 1 ==========================
// ==================================================

let age = 23

function yourAge1(age) {
	console.log("1-masala function declaration")
	console.log(`Sizning yoshingiz: ${age}`)
}

let yourAge2 = function (age) {
	console.log("1-masala function expration")
	console.log(`Sizning yoshingiz: ${age}`)
}
let yourAge3 = age => {
	console.log("1-masala arrow function")
	console.log(`Sizning yoshingiz: ${age}`)
}

// ==================================================
// ===================== 2 ==========================
// ==================================================



let num1 = 33
let num2 = 22

function sum1(num1, num2) {
	console.log("2-masala function declaration")
	console.log(`Natija: ${Number(num1) + Number(num2)}`)
}
let sum2 = function (num1, num2) {
	console.log("2-masala function expration")
	console.log(`Natija: ${Number(num1) + Number(num2)}`)
}
let sum3 = (num1, num2) => {
	console.log("2-masala arrow function")
	console.log(`Natija: ${Number(num1) + Number(num2)}`)
}

// ==================================================
// ===================== 3 ==========================
// ==================================================

let name = "Abdulaziz"

function hello1(name) {
	console.log("3-masala function declaration")
	console.log(`Salom, ${name}!`)
}
let hello2 = function (name) {
	console.log("3-masala function expration")
	console.log(`Salom, ${name}!`)
}
let hello3 = name => {
	console.log("3-masala arrow function")
	console.log(`Salom, ${name}!`)
}

// ==================================================
// ===================== 4 ==========================	
// ==================================================

let firstName = "Abdulaziz"
let lastName = "Abduxalilov"
function fullName1(firstName, lastName) {
	console.log("4-masala function declaration")
	console.log(`To'liq ismingiz: ${firstName} ${lastName}`)
}
let fullName2 = function (firstName, lastName) {
	console.log("4-masala function expration")
	console.log(`To'liq ismingiz: ${firstName} ${lastName}`)
}
let fullName3 = (firstName, lastName) => {
	console.log("4-masala arrow function")
	console.log(`To'liq ismingiz: ${firstName} ${lastName}`)
}


// ==================================================
// ===================== 5 ==========================	
// ==================================================

let uzunlik = 12;
let boyi =13

function perimetr1(uzunlik, boyi) {
	console.log("5-masala function declaration")
	console.log(`To'rtburchakning perimetri: ${2 * (Number(uzunlik) + Number(boyi))}`);
}	
let perimetr2 = function (uzunlik, boyi) {
	console.log("5-masala function expration")
	console.log(`To'rtburchakning perimetri: ${2 * (Number(uzunlik) + Number(boyi))}`);
}
let perimetr3 = (uzunlik, boyi) => {
	console.log("5-masala arrow function")
	console.log(`To'rtburchakning perimetri: ${2 * (Number(uzunlik) + Number(boyi))}`);
}

// ==================================================
// ===================== 6 ==========================	
// ==================================================

let tomon1 = 3
let tomon2 = 4
let tomon3 =5

function tomonlar1(tomon1, tomon2, tomon3) {
	console.log("6-masala function declaration")
	console.log(`Tomon a = ${tomon1}`)
	console.log(`Tomon b = ${tomon2}`)
	console.log(`Tomon c = ${tomon3}`)
}
let tomonlar2 = function (tomon1, tomon2, tomon3) {
	console.log("6-masala function expration")
	console.log(`Tomon a = ${tomon1}`)
	console.log(`Tomon b = ${tomon2}`)
	console.log(`Tomon c = ${tomon3}`)
}
let tomonlar3 = (tomon1, tomon2, tomon3) => {
	console.log("6-masala arrow function")
	console.log(`Tomon a = ${tomon1}`)
	console.log(`Tomon b = ${tomon2}`)
	console.log(`Tomon c = ${tomon3}`)
}

// ==================================================
// ===================== 7 ==========================	
// ==================================================

let number = 23

function square1(number) {
	console.log("7-masala function declaration")
	console.log(`Sonning kvadrati: ${Number(number) ** 2}`);
}
let square2 = function (number) {
	console.log("7-masala function expration")
	console.log(`Sonning kvadrati: ${Number(number) ** 2}`);
}
let square3 = (number) => {
	console.log("7-masala arrow function")
	console.log(`Sonning kvadrati: ${Number(number) ** 2}`);
}

// ==================================================
// ===================== 8 ==========================	
// ==================================================


let animal = "Ayiq"
let animalAge = 7

function animalInfo1(animal, age) {
	console.log("8-masala function declaration")
	console.log(` "${animal}",  ${age}`);
}
let animalInfo2 = function (animal, age) {
	console.log("8-masala function expration")
	console.log(` "${animal}",  ${age}`);
}
let animalInfo3 = (animal, age) => {
	console.log("8-masala arrow function")
	console.log(` "${animal}",  ${age}`);
}

// ==================================================
// ===================== 9 ==========================
// ==================================================

function helloWorld1() {
	console.log("9-masala function declaration")
	console.log('Hello, World!');
}
let helloWorld2 = function () {
	console.log("9-masala function expration")
	console.log('Hello, World!');
}
let helloWorld3 = () => {
	console.log("9-masala arrow function")
	console.log('Hello, World!');
}

// ==================================================
// ===================== 10 =========================
// ==================================================

let name1 = "Ayyubxon"
let name2 = "Asliddin"
let name3 = "Sardor"
let name4 = "Shukurulloh"
let name5 = "Abdulloh"

function names1(name1, name2, name3, name4, name5) {
	console.log("10-masala function declaration")
	console.log(`Ismlar: ${name1}, ${name2}, ${name3}, ${name4}, ${name5}`);
}
let names2 = function (name1, name2, name3, name4, name5) {
	console.log("10-masala function expration")
	console.log(`Ismlar: ${name1}, ${name2}, ${name3}, ${name4}, ${name5}`);
}

let names3 = (name1, name2, name3, name4, name5) => {
	console.log("10-masala arrow function")
	console.log(`Ismlar: ${name1}, ${name2}, ${name3}, ${name4}, ${name5}`);
}


// ==================================================
// ============= let EXPORT =========================
// ==================================================


export {age, num1, num2, name, firstName, lastName, uzunlik, boyi, tomon1,tomon2,tomon3,number,animal,animalAge,name1,name2,name3,name4,name5}


// ==================================================
// ============= funtion EXPORT =====================
// ==================================================

export {yourAge1, yourAge2, yourAge3, sum1, sum2, sum3, hello1, hello2, hello3, fullName1, fullName2, fullName3, perimetr1, perimetr2,perimetr3, tomonlar1, tomonlar2, tomonlar3, square1, square2, square3, animalInfo1,animalInfo2, animalInfo3, helloWorld1,helloWorld2, helloWorld3, names1, names2, names3}