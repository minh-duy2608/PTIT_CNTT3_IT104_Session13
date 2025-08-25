"use strict";
function introduceStudent(student) {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}
const student = {
    name: "An",
    age: 20,
    email: "an@example.com"
};
introduceStudent(student);
