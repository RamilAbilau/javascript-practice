// ------------- задание 3.1 - 3.3, 4.1: Часть 3: Наследование, Часть 4: Полиморфизм и super -------------

/*
Родительский класс: Создайте родительский класс Shape (Фигура).
У него должен быть один метод getArea(), который возвращает строку "Это площадь фигуры".

Дочерний класс (Прямоугольник): Создайте класс Rectangle, который наследуется от Shape.
Его конструктор должен принимать width (ширину) и height (высоту).

Дочерний класс (Круг): Создайте еще один класс Circle, который тоже наследуется от Shape.
Его конструктор должен принимать radius (радиус).

Переопределение метода: В дочерних классах Rectangle и Circle переопределите метод getArea().
В Rectangle он должен возвращать width * height.
В Circle он должен возвращать Math.PI * radius * radius.
*/

class Shape {

    getArea() {
        return "Это площадь фигуры";
    }
}


class Rectangle extends Shape {
    width;
    height;

    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}


class Circle extends Shape {
    radius;

    constructor(radius) {
        super();
        this.radius = radius;
    }

    getArea() {
        return Math.PI * this.radius * this.radius;
    }
}

const shape = new Shape();
const rectangle = new Rectangle(3, 4);
const circle = new Circle(4);

console.log(shape.getArea());       // Output: Это площадь фигуры
console.log(rectangle.getArea());   // Output: 12
console.log(circle.getArea());      // Output: 50.26548245743669