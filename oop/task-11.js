// ------------- задание 5.1: Часть 5: Практика "Protected" и сборка всего вместе -------------

/*
Практика "Protected": Создайте класс BankAccount с "защищенным" свойством _balance.
Создайте дочерний класс SavingsAccount (Сберегательный счет), у которого будет метод addInterest(rate).
Этот метод должен увеличивать _balance на указанный процент rate, используя свойство из родительского класса.
*/

class BankAccount {
    _balance;

    constructor(balance) {
        this._balance = balance;
    }
}

class SavingsAccount extends BankAccount {

    addInterest(rate) {
        this._balance = this._balance * ((100 + rate) / 100);
    }
}

const savingsAcc = new SavingsAccount(1000);

savingsAcc.addInterest(25);

console.log(savingsAcc._balance); // Output: 1250

savingsAcc.addInterest(10);

console.log(savingsAcc._balance); // Output: 1375