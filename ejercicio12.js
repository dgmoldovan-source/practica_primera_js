const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];


const duplicates2 = [
  'sushi',
  'sushi',
  'sushi',
  'sushi',
  'sushi'
];

function removeDuplicates(param) {
  // con indexof -- solo devuelve primero
  //pasar a otro array no porque dice eliminar...
  //for i y for j?  pero si eliminamos cosas cambia longitud yno vería todos los elem
  for(let i=0; i<param.length; i++) {
    let current = param[i];
    for(let j=i+1; j<param.length; j++){
        let duplicate = param[j];
        if (current == duplicate){
            param.splice(j,1);
            //console.log(i);
            //console.log(j);
            j-=1; //al eliminar uno volvemos una pos hacia atrás para no dejarnos nada
        }
    }
  }
  
  return param;
}

console.log(removeDuplicates(duplicates));
//console.log(removeDuplicates(duplicates2));