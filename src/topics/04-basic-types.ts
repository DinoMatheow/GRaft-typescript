

interface superHero {
name: string;
age: number;
address:Address; 
showAddress:()=> string;
}

interface Address{
    street: string;
    country: string;
    city: string;
}
//cuando tenemos un objeto, es mejor separarlos en mas objetos para que sean mas faciles de leer//
const superHero: superHero = {
    name: 'Spiderman',
    age:30,
    address: {
        street: 'Main St',
        country: 'usa',
        city:'NY',
    },
    showAddress(){
        return this.name + ',' + this.address.city + ', ' + this.address.country;
    }
}

const address = superHero.showAddress();
console.log(address);

export {};