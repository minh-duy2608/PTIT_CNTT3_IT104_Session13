"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
class ParttimeJob extends Job {
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    constructor(type) {
        super(type);
    }
    calculateSalary() {
        return 10000000;
    }
}
const partTimeJob = new ParttimeJob("Part-time", 20);
const fullTimeJob = new FulltimeJob("Full-time");
partTimeJob.printType();
console.log(`Lương Part-time: ${partTimeJob.calculateSalary()} VND`);
fullTimeJob.printType();
console.log(`Lương Full-time: ${fullTimeJob.calculateSalary()} VND`);
