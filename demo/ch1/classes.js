class Shape {
    constructor() {
        // super
    }
}

class Circle extends Shape {
    constructor(r) {
        super()
        this.r = r
    }

    get area() {
        return 3.14 * this.r * this.r
    }

    set r(value) {
        if (value < 0) {
            throw new Error("Radius cannot be negative")
        }
        this.r = value;
    }
}

class Rectangle extends Shape {
    constructor(l, h) {
        super()
        this.l = l;
        this.h = h;
    }

    area() {
        return this.l * this.h
    }
}

const r = new Rectangle(2, 3);
const c = new Circle(1)
c.r = 12;

console.log(c.area) // acces via get
console.log(r.area()) // acces via function


console.log(r instanceof Rectangle) // true
console.log(r instanceof Shape) // true
console.log(r instanceof Object) // true
console.log(r instanceof Circle) // false