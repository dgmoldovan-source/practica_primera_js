const mixedElements = [6, 1, 'Rayo', 1, 'vallecano', '10', 'upgrade', 8, 'hub'];

function averageWord(param) {

    let sum = param.reduce((total, elem) =>{
        if (typeof(elem) == "number") {
            return total + elem;
        } else{
               return total + elem.length;
            }
         }
    , 0);

    console.log(sum);
    let avg = sum/param.length;

    return avg;
}

console.log(averageWord(mixedElements));