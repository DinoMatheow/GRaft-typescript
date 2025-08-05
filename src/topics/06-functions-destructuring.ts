export interface Product {
description: string;
price: number;

}

const phone: Product = {
  description: 'Iphone 15',
  price: 100.0

}
const tablet: Product = {
    description: 'Ipad Pro',
    price: 150.0
}

 interface taxCalculationOptions {
    tax: number;
    products: Product[]; 
}

 // function taxCalculation( options:taxCalculationOptions ): number[]
//function taxCalculation( {tax, products}:taxCalculationOptions ): [number, number] 

export function taxCalculation( options:taxCalculationOptions ): [number, number] {      
let total = 0;
 const {tax, products} = options;
products.forEach( ({price}) => {                             // product =>
    total+=price;                                         //total+=product.price;
});

return [total, total * tax];

}


const shoppingCar = [phone, tablet];
const tax = 0.15;

const result = taxCalculation({
products: shoppingCar,
tax,
}) 

console.log('Total',result[0]);
console.log('Tax', result[1]);


