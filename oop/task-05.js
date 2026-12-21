// ------------- задание 2.2: Часть 2: Инкапсуляция -------------

/*
Публичный метод для приватного свойства: Добавьте в класс Customer публичный метод getCustomerInfo(),
который будет возвращать строку вида: "Покупатель: [имя], ID: [айди]".
Убедитесь, что получить доступ к #customerID напрямую невозможно.
*/

class Customer {
    name;
    #customerID;

    constructor(name) {
        this.name = name;
        this.#customerID = crypto.randomUUID();
    }

    getCustomerInfo() {
        return `Покупатель: ${this.name}, ID: ${this.#customerID}`;
    }
}

const customer = new Customer("Ramil");

console.log(customer.getCustomerInfo()); // Output: Покупатель: Ramil, ID: c7e2ac34-dbf1-47d3-9626-e526fade4850

console.log(customer.customerID); // Output: undefined