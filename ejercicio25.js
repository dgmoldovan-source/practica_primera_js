const products = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];

let totalSales = 0;

for (product of products){
    //console.log(product.sellCount)
    totalSales+= product.sellCount;
}

//console.log(products.length);
let averageSellCount = totalSales/products.length;
console.log(averageSellCount);