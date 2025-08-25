class Employee {
  constructor(
    public name: string,
    protected company: string,
    private phone: string
  ) {}

  printInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Company: ${this.company}`);
    console.log(`Phone: ${this.phone}`);
  }
}

const employee = new Employee("Nguyen Van A", "IT", "0901234567");
employee.printInfo();