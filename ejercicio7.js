function getMaxNumber(numberOne , numberTwo) {
  if (numberOne > numberTwo) {
    return numberOne;
  }
  else {
    return numberTwo;   
  }
}

console.log(getMaxNumber(5,10));
console.log(getMaxNumber(10,5));
console.log(getMaxNumber(5,5));