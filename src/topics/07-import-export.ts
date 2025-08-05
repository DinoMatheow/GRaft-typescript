
 import {Product, taxCalculation} from './06-functions-destructuring'
  
const shoppingCar:Product[]=[
    {
        description: 'Iphone',
        price: 100
    },
    {
        description: 'Ipad',
        price: 300
    }


];

const [total, tax]= taxCalculation({
    products: shoppingCar,
    tax: 0.15
});
 

console.log('Total', total);
console.log('Tax', tax);



