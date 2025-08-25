"use strict";
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class RectangleShape {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
const circle = new Circle(4);
const rectangleShape = new RectangleShape(5, 3);
console.log(`Diện tích hình tròn: ${circle.calculateArea().toFixed(2)}`);
console.log(`Chu vi hình tròn: ${circle.calculatePerimeter().toFixed(2)}`);
console.log(`Diện tích hình chữ nhật: ${rectangleShape.calculateArea()}`);
console.log(`Chu vi hình chữ nhật: ${rectangleShape.calculatePerimeter()}`);
