"use strict";
class Animal {
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return '';
    }
    getDetail() {
        return '';
    }
    move() {
        return '';
    }
    feed() {
        return '';
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move() {
        return `phuong thuc di chuyen la chay`;
    }
    setFulColor(new_furcolor) {
        this.furColor = new_furcolor;
    }
    getFurColor() {
        return 'Mau cua dong vat co vu';
    }
}
class Reptile extends Animal {
    constructor(name, age, venemous) {
        super(name, age, venemous);
        this.name = name;
        this.age = age;
        this.venemous = venemous;
    }
    move() {
        return 'phuong thuc di chuyen la bo';
    }
}
let animals = [new Bird("Dai Bang", 2, 10), new Mammal("Ho", 5, "Mau Vang"), new Reptile("Ran", 3, true)];
animals.forEach(item => console.log(item.move()));
