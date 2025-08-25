// class Student {
//     private id: number;
    

//     constructor(id: number, name: string) {
//         this.id = id;
//         this.name = name;
//     }

//     public getId(): number {
//         return this.id;
//     }

//     public getName(): string {
//         return this.name;
//     }

//     public setName(newName: string): void {
//         this.name = newName;
//     }
// }

// let allStudents: Student[] = [];

// class Classroom {
//     private students: Student[] = [];

//     constructor() {
//         this.students = [];
//     }

//     public showStudents(): void {
//         if (this.students.length === 0) {
//             console.log("Không có học sinh trong lớp học.");
//             return;
//         }
//         console.log("Danh sách học sinh trong lớp:");
//         this.students.forEach(student => {
//             console.log(`Mã số: ${student.getId()}, Tên: ${student.getName()}`);
//         });
//     }

//     public addStudent(student: Student): void {
//         this.students.push(student);
//         console.log(`Đã thêm học sinh ${student.getName()} vào lớp học.`);
//     }

//     public filterStudent(id: number): Student | undefined {
//         const student = this.students.find(student => student.getId() === id);
//         if (student) {
//             console.log(`Tìm thấy học sinh: Mã số: ${student.getId()}, Tên: ${student.getName()}`);
//         } else {
//             console.log(`Không tìm thấy học sinh với mã số: ${id}`);
//         }
//         return student;
//     }

//     public addStudentInClass(studentId: number): void {
//         const studentIndex = allStudents.findIndex(student => student.getId() === studentId);
//         if (studentIndex !== -1) {
//             const student = allStudents[studentIndex];
//             this.addStudent(student);
//             allStudents.splice(studentIndex, 1);
//             console.log(`Học sinh ${student.getName()} đã được xóa khỏi danh sách tất cả học sinh.`);
//         } else {
//             console.log(`Không tìm thấy học sinh với mã số: ${studentId} trong danh sách tất cả học sinh.`);
//         }
//     }

//     public removeStudent(studentId: number): void {
//         const studentIndex = this.students.findIndex(student => student.getId() === studentId);
//         if (studentIndex !== -1) {
//             const student = this.students[studentIndex];
//             this.students.splice(studentIndex, 1);
//             allStudents.push(student);
//             console.log(`Đã xóa học sinh ${student.getName()} khỏi lớp học và thêm vào danh sách tất cả học sinh.`);
//         } else {
//             console.log(`Không tìm thấy học sinh với mã số: ${studentId} trong lớp học.`);
//         }
//     }

//     public editStudent(studentId: number, newName: string): void {
//         const student = this.students.find(student => student.getId() === studentId);
//         if (student) {
//             const oldName = student.getName();
//             student.setName(newName);
//             console.log(`Đã chỉnh sửa tên học sinh từ ${oldName} thành ${newName}.`);
//         } else {
//             console.log(`Không tìm thấy học sinh với mã số: ${studentId} để chỉnh sửa.`);
//         }
//     }
// }

// allStudents.push(new Student(1, "Nhật"));
// allStudents.push(new Student(2, "Duy"));
// allStudents.push(new Student(3, "Huy"));
// allStudents.push(new Student(4, "Long"));
// allStudents.push(new Student(5, "Sơn"));
// allStudents.push(new Student(6, "Công"));

// console.log("Danh sách tất cả học sinh ban đầu:");
// allStudents.forEach(student => {
//     console.log(`Mã số: ${student.getId()}, Tên: ${student.getName()}`);
// });

// const classroom1 = new Classroom();
// const classroom2 = new Classroom();

// console.log("\nThêm học sinh vào Lớp 1:");
// classroom1.addStudentInClass(1);
// classroom1.addStudentInClass(2);
// classroom1.addStudentInClass(3);

// console.log("\nThêm học sinh vào Lớp 2:");
// classroom2.addStudentInClass(4);
// classroom2.addStudentInClass(5);
// classroom2.addStudentInClass(6);

// console.log("\nDanh sách học sinh trong Lớp 1 ban đầu:");
// classroom1.showStudents();

// console.log("\nChỉnh sửa học sinh trong Lớp 1:");
// classroom1.editStudent(2, "Bình Minh");

// console.log("\nDanh sách học sinh trong Lớp 1 sau khi chỉnh sửa:");
// classroom1.showStudents();

// console.log("\nXóa học sinh trong Lớp 1:");
// classroom1.removeStudent(3);

// console.log("\nDanh sách học sinh trong Lớp 1 sau khi xóa:");
// classroom1.showStudents();

// console.log("\nDanh sách tất cả học sinh sau khi xóa từ lớp:");
// allStudents.forEach(student => {
//     console.log(`Mã số: ${student.getId()}, Tên: ${student.getName()}`);
// });

// console.log("\nLọc học sinh trong Lớp 1:");
// classroom1.filterStudent(2);
// classroom1.filterStudent(7); 