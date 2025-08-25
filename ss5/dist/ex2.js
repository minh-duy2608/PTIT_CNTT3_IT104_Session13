"use strict";
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
const students = [
    new Student(1, 20, "student1@example.com"),
    new Student(2, 21, "student2@example.com"),
    new Student(3, 19, "student3@example.com")
];
students.forEach(student => {
    console.log(`ID: ${student.id}, Age: ${student.age}, Email: ${student.email}`);
});
