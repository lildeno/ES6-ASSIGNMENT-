/*A class is a type of function, but instead of using the keyword "function"
to initiate it we use "class" and the properties are assigned inside a
"constructor()" method
*/
class car{
    constructor(name){  
        this.brand = name;
    }
    
    present(){
        return 'I have a' + this.brand;
    }
}

const mycar = new car ("BMW");
mycar.present();

console.log(mycar)