const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук",  price: 50000, quantity: 1 },
      { name: "Мышь",     price: 1500,  quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол",   price: 1000,  quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500,  quantity: 1 },
      { name: "Монитор",    price: 12000, quantity: 1 }
    ]
  }
];

var all = 0;
var big = 0;
var buyer = "";
var products = {};

for (var i = 0; i < orders.length; i++) {

  var sum = 0;

  for (var j = 0; j < orders[i].items.length; j++) {
    var item = orders[i].items[j];

    sum = sum + item.price * item.quantity;

    products[item.name] = (products[item.name] || 0) + item.quantity;
  }

  all = all + sum;

  
  if (sum > big) {
    big = sum;
    buyer = orders[i].customer;
  }

  console.log(sum); 
}

var popularCount = 0;
var popularItem = "";

for (var key in products) {
  if (products[key] > popularCount) {
    popularCount = products[key];
    popularItem = key;
  }
}

console.log(all);    
console.log(buyer, big);    
console.log(products);      
console.log(popularItem, popularCount); 
