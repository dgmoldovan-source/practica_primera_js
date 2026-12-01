const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(param) {

    let sum = param.reduce((total, number) => total + number, 0);
    let avg = sum/param.length;

    return avg;
}

console.log(average(numbers));