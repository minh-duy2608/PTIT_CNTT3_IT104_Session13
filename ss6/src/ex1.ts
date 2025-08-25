abstract class Shape {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }

  abstract getSize(): void;
}

class Rectangle extends Shape {
  private width: number;
  private height: number;

  constructor(name: string, width: number, height: number) {
    super(name);
    this.width = width;
    this.height = height;
  }

  getSize(): void {
    console.log(`Kích thước của hình ${this.name}: chiều rộng = ${this.width}, chiều cao = ${this.height}`);
  }
}

const rectangle = new Rectangle("Hình Chữ Nhật", 5, 3);
console.log(`Tên hình: ${rectangle.getName()}`);
rectangle.getSize();