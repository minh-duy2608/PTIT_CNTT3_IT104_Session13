interface IAnimal{
    name: string;
    age: number;
    category: string|number|boolean;

    sound(): string;
    getDetail(): string;
    move():string;
    feed():string;
}

abstract class Animal implements IAnimal {
    name:string;
    age:number;
    category: string|number|boolean;
    constructor (name: string, age: number, category: string|number|boolean) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound(): string {
        return '';
    }
    getDetail(): string {
        return '';
    }
    move(): string {
        return '';
    }
    feed(): string {
        return '';
    }
}

class Bird extends Animal {
    wingSpan:number|string;
    constructor (name:string, age:number, wingSpan:number|string){
        super(name, age, wingSpan);
        this.name=name;
        this.age=age;
        this.wingSpan=wingSpan;
    }
}

class Mammal extends Animal{
    furColor:string;
    constructor (name:string, age:number, furColor:string){
        super(name, age, furColor);
        this.name=name;
        this.age=age;
        this.furColor=furColor;
    }
    move(): string {
        return `phuong thuc di chuyen la chay`;
    }

    setFulColor(new_furcolor:string){
        this.furColor=new_furcolor;
    }
    getFurColor(): string {
        return 'Mau cua dong vat co vu'
    }
}

class Reptile extends Animal{
    venemous:boolean;
    constructor (name:string, age:number, venemous:boolean){
        super(name, age, venemous);
        this.name=name;
        this.age=age;
        this.venemous=venemous;
    }
    move(): string {
        return'phuong thuc di chuyen la bo';
    }
}

let animals=[new Bird("Dai Bang",2,10),new Mammal("Ho",5,"Mau Vang"),new Reptile("Ran",3,true)];
animals.forEach(item=>console.log(item.move()));