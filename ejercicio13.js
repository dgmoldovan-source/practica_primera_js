const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function finderName(param, name) {

    let check = [];
    let exists = (param.indexOf(name) >= 0);
    check.push(exists);

    if (exists) {
       check.push(param.indexOf(name));
    } 

    return check;
}

console.log(finderName(nameFinder, "Peter"));
console.log(finderName(nameFinder, "Mark"));