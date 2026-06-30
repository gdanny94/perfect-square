 function isSquare(n){
  //given a number
  //determine if its a perfect square
  //0 => true
  //4 => true 
  //3=> false
  // need to check if num is has squrt   
   
   return Math.sqrt(n) % 1 === 0
  
}

console.log(isSquare(0))//true
console.log(isSquare(3))//false
console.log(isSquare(-1))//false
console.log(isSquare(-2))//false
console.log(isSquare(9))//true 