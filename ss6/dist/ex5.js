"use strict";
class Vehicle {
    constructor() {
        this.speed = 0;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }
    stop() {
        this.speed = 0;
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp(20);
myVehicle.slowDown(5);
myVehicle.stop();
