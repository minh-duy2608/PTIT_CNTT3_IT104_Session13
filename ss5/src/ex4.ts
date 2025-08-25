class VehicleDetails {
  constructor(
    public name: string,
    protected year: number,
    private company: string,
    readonly id: string
  ) {}

  printInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Year: ${this.year}`);
    console.log(`Company: ${this.company}`);
    console.log(`ID: ${this.id}`);
  }
}

const vehicle = new VehicleDetails("SUV", 2023, "Ford", "V001");
vehicle.printInfo();