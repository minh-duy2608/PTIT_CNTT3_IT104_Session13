//Abstract Method:

// Sử dụng khi bạn muốn định nghĩa một hành vi chung (hợp đồng) mà các lớp con phải triển khai theo cách riêng
// Thích hợp trong các tình huống cần đảm bảo các lớp con cung cấp triển khai cụ thể cho một phương thức

// Method thông thường:

// Sử dụng khi hành vi là chung cho tất cả các lớp con và không cần thay đổi, ví dụ: in thông tin cơ bản của một đối tượng
// Có thể dùng khi bạn muốn cung cấp một triển khai mặc định mà lớp con có thể sử dụng hoặc ghi đè nếu cần

// Ví dụ minh họa:
abstract class MyVehicle {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    public getName(): string {
        return this.name;
    }

    abstract calculateSpeed(): number;
}

class Car extends MyVehicle {
    private maxSpeed: number;

    constructor(name: string, maxSpeed: number) {
        super(name);
        this.maxSpeed = maxSpeed;
    }

    public calculateSpeed(): number {
        return this.maxSpeed; 
    }
}

class Bicycle extends MyVehicle {
    private pedalPower: number;

    constructor(name: string, pedalPower: number) {
        super(name);
        this.pedalPower = pedalPower;
    }

    public calculateSpeed(): number {
        return this.pedalPower * 2; 
    }
}

const car = new Car("Toyota", 200);
const bicycle = new Bicycle("Mountain Bike", 15);

console.log(`${car.getName()} speed: ${car.calculateSpeed()} km/h`);
console.log(`${bicycle.getName()} speed: ${bicycle.calculateSpeed()} km/h`);