//The tenary operator is simplified conditional operators like if/else

let age = 10

/*if(age >= 20){
    console.log("can vote")
}else{
    console.log("cannot vote")
}*/

const votable = age>=20? "Can Vote" : "Cannot Vote"
console.log(votable)