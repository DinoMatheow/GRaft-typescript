


export class Person {

  //  public name?: string;
    //public address?: string;

    constructor(
        public firstName:string,
        public lastName: string, 
        private addres:string = 'Not difined'){

//this.name= 'Axel';
//this.address= ' New York';
}
}

// export class Hero extends Person{
//  constructor(
//     public alterEgo:string,
//     public age: number,
//     public realName: string, 

//  ){   super (realName, 'Gotica')

//  }


// }

export class Hero {

        //  public person: Person;


 
    constructor(
       public alterEgo:string,
       public age: number,
       public realName: string,
       public person: Person,  
   
    ){   
        //   this.person= new Person(realName);
    }
   
   
   }



const Bruce = new Person('Bruce', 'Wayne', 'Gotica');
const iroman = new Hero('Batman', 40,'Bruce', Bruce );  

console.log(iroman);