// ------------- задание 2.1: Часть 2: Инкапсуляция -------------

/*
Приватное свойство: Создайте класс Customer (Покупатель). У него должны быть публичное
свойство name и приватное свойство #customerID, которое генерируется как случайное число при создании объекта.
*/

class Customer {
    name;
    #customerID;

    constructor(name) {
        this.name = name;
        this.#customerID = crypto.randomUUID();
    }

    get customerID() {
        return this.#customerID;
    }
}

const customer = new Customer("Ramil");

console.log(customer.customerID); // Output: 1e6f0c46-6766-4e64-b8c0-bd3e0393a0c8