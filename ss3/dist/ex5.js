"use strict";
let firstName = "john";
let lastName = "doe";
if (firstName[0] === firstName[0].toLowerCase()) {
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
}
if (lastName[0] === lastName[0].toLowerCase()) {
    lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1);
}
let fullName = firstName + " " + lastName;
console.log("Full Name:", fullName);
