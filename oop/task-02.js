// ------------- задание 1.2: Часть 1: Классы и Объекты -------------

/*
Добавление метода: Добавьте в класс Product метод getPriceWithDiscount(discount), который
принимает скидку в процентах (например, 10) и возвращает новую цену с учетом скидки.
*/

class Product {
    name;
    price;

    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getPriceWithDiscount(discount) {
        return this.price * ((100 - discount) / 100);
    }
}

const product = new Product("PlayStation", 999);

console.log(product.getPriceWithDiscount(50)); // Output: 499.5