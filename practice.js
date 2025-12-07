// //questions 1
// car={

//     barnd:'Toyota',
//     model: 'corolla',
//     year:2020,

// }
// console.log(car)

// mobilephone={
//     company:'sumsung',
//     storage:'128GB',
//     bettery:'95%'
// }
// console.log(mobilephone)

// //questions 2
// //constructor function

// function product( name,price ,instock){
//     this.name=name,
//     this.price=price,
//     this.instock=instock

// }
// product1= new product('laptop', 3200,'true')
// product2= new product('dhalo', 7200,'true')
// product3= new product('muraxad', 6200,'true')
// product4= new product('fiilo', 4,'true')
// product5= new product('remote', 9200,'true')

// console.log(product1)
// console.log(product2)
// console.log(product3)
// console.log(product4)
// console.log(product5)

// function Creatbook(title ,author, pages){
//     this.title=title,
//     this.author=author,
//     this.pages=pages
// }
// Creatbook1=new Creatbook('javaScript','moha','100 pages')
// Creatbook2=new Creatbook('javaScript','ameen','700 pages')
// Creatbook3=new Creatbook('javaScript','juxa','400 pages')
// Creatbook4=new Creatbook('javaScript','samiiro','500 pages')
// console.log(Creatbook1)
// console.log(Creatbook2)
// console.log(Creatbook3)
// console.log(Creatbook4)



// //questions 3
// //ES6class
// class BankAccount{
//     constructor(accoutNumber,ownerName,balance){
//         this.accoutNumber=accoutNumber
//         this.ownerName=ownerName
//         this.balance=balance
//     }

// }

//    BankAccount1=new BankAccount('0234' ,'cali','4002')
//    BankAccount2=new BankAccount('0235' ,'migoz','5002') 
//    BankAccount3=new BankAccount('0236' ,'moha','47002')  
//    BankAccount4=new BankAccount('02366' ,'juxa','49002') 
//    BankAccount5=new BankAccount('023477' ,'ahmet','40002')
   
//    console.log(BankAccount1.ownerName)
//    console.log(BankAccount2['balance'])
//    console.log(BankAccount3.accoutNumber)
//    console.log(BankAccount4['ownerName'])

//    BankAccount1.level=['phd']
//    console.log(BankAccount1)

//    class animal{
//     constructor(type, color ,age,){
//         this.type=type
//         this.color=color
//         this.age=age
//     }
//    }

//    animal1=new animal('cat','black','32')  
//    animal2=new animal('dog','orange','43')
//    animal3=new animal('dolphin','yellow','22')
//    animal4=new animal('elephant','blue neavy','12')
//    console.log(animal1)
//     console.log(animal2)
//     console.log(animal3)
//     console.log(animal4)

// //question 4
// hotelRoom={
//     roomNumber:105,
//     price:50,
//     type:'single'
// }
// console.log('original price:',hotelRoom)
// hotelRoom.price=40;
// console.log('updte hotel room:',hotelRoom)


// laptop={
//     brand:'dell',
//     ram:'8GB',
//     price:700
// }
// console.log('brand',laptop.brand)
// laptop.ram='16GB';
// console.log('updated laptop',laptop);

// //question 5

// Create the student object
let student = {
    name: "Maryam",
    grade: "A",
    school: "Afbaro Academy"
};

student.age = 18;
student["favorite-subject"] = "Physics";
console.log(student);


// Create the shop item object
let shopItem = {
    itemName: "Milk",
    price: 2,
    category: "Food"
};
shopItem.quantity = 30;
shopItem["discount-percentage"] = 10;
console.log(shopItem);

//question 6

// Create the city information object
let cityInfo = {
    population: 500000,
    mayor: "Hassan",
    area: "200 sq km"
};
for (let key in cityInfo) {
    console.log(key + ": " + cityInfo[key]);
}

// Create the classroom schedule object
let schedule = {
    math: "8:00 AM",
    english: "10:00 AM",
    science: "1:00 PM"
};
for (let subject in schedule) {
    console.log(subject + ": " + schedule[subject]);
}

















// //question 7
//  jsonString = '{"name": "sara", "age": 20, "country": "kenya"}';
//  person = JSON.parse(jsonString);

// console.log('name', person.name);
// console.log('age', person.age);
// console.log('country', person.country);

// weather={
//     temperature:'32',
//     humidity :'70',
//     condition:'sunny'
// }
// jsonString=JSON.stringify(weather);
// finalweather=JSON.parse(jsonString);
// console.log(finalweather)

 