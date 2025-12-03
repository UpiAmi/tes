class animal {
    constructor(type) {
        if (type === 'dog') {
            this.type = 'dog';
            this.sound = 'woof';
            this.color = 'brown';
        } else if (type === 'cat') {
            this.type = 'cat';
            this.sound = 'meow';
            this.color = 'orange';
        } else {
            throw new Error('Invalid animal type. Choose "dog" or "cat".');
        }
    }

    makeSound() {
        return this.sound;
    }

    describe() {
        return `I am a ${this.type} and I say ${this.sound}!`;
    }
}

// Example usage:
// const myDog = new animal('dog');
// console.log(myDog.describe()); // I am a dog and I say woof!

// const myCat = new animal('cat');
// console.log(myCat.describe()); // I am a cat and I say meow!