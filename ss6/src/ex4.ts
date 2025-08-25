interface Geometry {
  calculateArea(): number;
  calculatePerimeter(): number;
}

class Circle implements Geometry {
  private radius: number;

  constructor(radius: number) {
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }

  calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class RectangleShape implements Geometry {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }

  calculatePerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

const circle = new Circle(4);
const rectangleShape = new RectangleShape(5, 3);

console.log(`Diện tích hình tròn: ${circle.calculateArea().toFixed(2)}`);
console.log(`Chu vi hình tròn: ${circle.calculatePerimeter().toFixed(2)}`);
console.log(`Diện tích hình chữ nhật: ${rectangleShape.calculateArea()}`);
console.log(`Chu vi hình chữ nhật: ${rectangleShape.calculatePerimeter()}`);