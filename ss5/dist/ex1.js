"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
const vehicle1 = new Vehicle("Sedan", 2022, "Toyota");
const vehicle2 = new Vehicle("Motorcycle", 2023, "Honda");
console.log(`Phương tiện 1: ${vehicle1.name}, Năm: ${vehicle1.year}, Hãng: ${vehicle1.company}`);
console.log(`Phương tiện 2: ${vehicle2.name}, Năm: ${vehicle2.year}, Hãng: ${vehicle2.company}`);
