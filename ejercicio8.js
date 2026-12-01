const avengers = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];



function findLongestWord(param) {

    let longest = "";
    //console.log(longest.length);

    for (let i=0; i<param.length; i++){
        //console.log(param[i].length);
        if (param[i].length > longest.length){
            longest = param[i];
            //console.log(longest);
        } 
    }
    return longest;
}

console.log(findLongestWord(avengers));