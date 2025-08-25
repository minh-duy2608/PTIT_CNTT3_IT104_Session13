const show = (name: string, age: number, job: string) => {
    return `Ten: ${name} - Tuoi: ${age} - CV: ${job}`;
}

let userName: string = "duy";
let age: number = 10;
let job: string = "sinh vien";

console.log(show(userName, age, job));