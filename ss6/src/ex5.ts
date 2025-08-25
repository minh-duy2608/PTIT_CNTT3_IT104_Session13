interface changeSpeed {
    speedUp(amount: number): void;
    slowDown(amount: number): void;
    stop(): void;
}

class Vehicle implements changeSpeed {
    private speed: number = 0;

    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }

    slowDown(amount: number): void {
        
        this.speed = Math.max(0, this.speed - amount);
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Tốc độ hiện tại: ${this.speed}`);
    }
}

const myVehicle = new Vehicle();
myVehicle.speedUp(20);
myVehicle.slowDown(5);
myVehicle.stop();
