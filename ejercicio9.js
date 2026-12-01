const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumAll(param) {
    
    let sum = param.reduce((total, number) => total + number, 0);

    return sum;
}

console.log(sumAll(numbers));