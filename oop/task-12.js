// ------------- задание 5.2: Часть 5: Практика "Protected" и сборка всего вместе -------------

/*
Финальное задание: Создайте класс Order (Заказ).
Он должен содержать приватное поле #products (массив).
Иметь публичный метод addProduct(product), который добавляет экземпляр класса Product (из Задания 1) в заказ.
Иметь публичный метод getTotalPrice(), который рассчитывает и возвращает общую стоимость всех товаров в заказе.
*/

class Product {
    name;
    #price;

    constructor(name, price) {
        this.name = name;
        this.#price = price;
    }

    get price() {
        return this.#price;
    }
}

class Order {
    #products;

    constructor() {
        this.#products = [];
    }

    addProduct(product) {
        this.#products.push(product);
    }

    getTotalPrice() {
        let total = 0;
        for (const product of this.#products) {
            total += product.price;
        }
        return total;
    }
}

const order = new Order();

order.addProduct(new Product("Iphone 17", 999))
order.addProduct(new Product("Iphone 18", 1299))

console.log(order.getTotalPrice()); // Output: 2298