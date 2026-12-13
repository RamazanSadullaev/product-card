class Drink {
    #temperature;
    constructor (name, price, size, temperature) {

        if (new.target === Drink) {
    throw new Error ("Нельзя создать экземпляр класса Drink")
}
        this.name = name;
        this.price = price;
        this.size = size;
        this.#temperature = temperature;
    }

    getTemperature() {
        return this.#temperature
    }

    setTemperature (temperature) {
        this.#temperature = temperature
    }

    getInfo() {
        return `${this.name} ${this.size} мл ${this.price} ₽`
    }

    #prepare() {
        console.log ("Готовим напиток")
    }

    serve() {
        this.#prepare ()
        if (this.getTemperature()> 60){
            this.setTemperature(this.getTemperature() - 5)
        }
        console.log (`Подаём ${this.name}`)
    }
}

class Coffee extends Drink {
     constructor (name, price, size, temperature, beans) {
        super (name, price, size, temperature)
        this.beans = beans
     }
     getInfo() {
        return `${super.getInfo()}, зерна ${this.beans}`
     }
    }

    class Tea extends Drink {
        constructor (name, price, size, temperature, teaType) {
            super (name, price, size, temperature)
            this.teaType = teaType
        }
        getInfo() {
            return `${super.getInfo()}, вид чая ${this.teaType}`
        }
    }

    class Lemonade extends Drink {
        constructor (name, price, size, temperature, flavor) {
            super(name, price, size, temperature)
            this.flavor = flavor
        }
        getInfo() {
            return `${super.getInfo()}, сироп ${this.flavor}`
        }
    }

    class Cafe {
        constructor (name, location) {
        this.name = name
        this.location = location
        }
        getInfo() {
            return `Кафе ${this.name} ,адрес ${this.location} `
        }
        orderDrink (drink) {
            drink.serve()
        }
    }

    const coffe = new Coffee ("Латте", 350, 300, 60, "Робуста")
    const tea = new Tea ("Чай", 300, 200, 80, "Зелёный")
    const lemonade = new Lemonade ("Лимонад", 400, 330, 0, "Грушовый")
    const cafe = new Cafe ("LOBBY", "Гагарина 33")

    console.log (coffe.getInfo())
    console.log (tea.getInfo())
    console.log (lemonade.getInfo())
    console.log (cafe.getInfo())

    cafe.orderDrink(coffe)
    cafe.orderDrink(tea)
    cafe.orderDrink(lemonade)

      console.log (tea.getTemperature())