export   interface  Passenger{
   name: string;
   children?: string[];

}

const Passenger1: Passenger ={
     name: 'David',

}

const Passenger2: Passenger ={
    name: 'David',
    children: ['Natalia', 'Bruce'],
    
}

const printChildren = (passenger:Passenger) => {

 const howManyChildren = passenger.children?.length || 0;
 console.log(passenger.name,howManyChildren);

}

printChildren( Passenger1 );