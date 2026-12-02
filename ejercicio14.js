const counterWords = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'upgrade',
  'code'
];

function repeatCounter(param) {
  let arrayCont = [];
  for(let i=0; i<param.length; i++) {
    let current = param[i];
    let cont = 0;
    for(let j=i+1; j<param.length; j++){
        let duplicate = param[j];
        if (current == duplicate){
            cont++;
        }
    }
    arrayCont.push(cont);
  }
  
  return arrayCont;
}

console.log(repeatCounter(counterWords));

