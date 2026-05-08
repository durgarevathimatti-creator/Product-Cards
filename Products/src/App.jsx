
import './App.css'

function App() {
  let products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 599,
    rating: 4.2,
    image: "./1.png"
  },
  {
    id: 2,
    name: "Bluetooth Speaker",
    price: 1499,
    rating: 4.5,
    image: "./2.png"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 2999,
    rating: 4.4,
    image: "./3.png"
  },
  {
    id: 4,
    name: "Gaming Keyboard",
    price: 1999,
    rating: 4.3,
    image: "./4.png"
  },
  {
    id: 5,
    name: "USB Hub",
    price: 799,
    rating: 4.1,
    image: "./5.png"
  },
  {
    id: 6,
    name: "Laptop Stand",
    price: 999,
    rating: 4.6,
    image: "./6.png"
  },
  {
    id: 7,
    name: "Headphones",
    price: 2499,
    rating: 4.7,
    image: "./7.png"
  },
  {
    id: 8,
    name: "Mobile Charger",
    price: 499,
    rating: 4.0,
    image: "./8.png"
  },
  {
    id: 9,
    name: "Power Bank",
    price: 1799,
    rating: 4.4,
    image: "./8.png"
  },
  {
    id: 10,
    name: "LED Monitor",
    price: 8999,
    rating: 4.8,
    image: "./10.png"
  },
  {
    id: 11,
    name: "Tablet",
    price: 12999,
    rating: 4.3,
    image: "./11.png"
  },
  {
    id: 12,
    name: "External Hard Disk",
    price: 3499,
    rating: 4.5,
    image: "./12.png"
  },
  {
    id: 13,
    name: "Web Camera",
    price: 1599,
    rating: 4.2,
    image: "./13.png"
  },
  {
    id: 14,
    name: "Microphone",
    price: 1899,
    rating: 4.4,
    image: "./14.png"
  },
  {
    id: 15,
    name: "Office Chair",
    price: 5999,
    rating: 4.6,
    image: "./15.png"
  },
  {
    id: 16,
    name: "Printer",
    price: 7499,
    rating: 4.1,
    image: "./16.png"
  },
  {
    id: 17,
    name: "Router",
    price: 2299,
    rating: 4.3,
    image: "./17.png"
  },
  {
    id: 18,
    name: "Projector",
    price: 15999,
    rating: 4.7,
    image: "./18.png"
  },
  {
    id: 19,
    name: "SSD 1TB",
    price: 4999,
    rating: 4.8,
    image: "./19.png"
  },
  {
    id: 20,
    name: "Mechanical Keyboard",
    price: 3499,
    rating: 4.5,
    image: "./20.png"
  }
];
let result = products.map((item) => {
    return (
      <div className='card' key={item.id}>
        
        <img src={item.image} alt="Product" />

        <h2>{item.name}</h2>

        <h3>₹ {item.price}</h3>

        <h4>⭐ {item.rating}</h4>

        <button className='btn'>Buy Now</button>

      </div>
    )
  });

  return (
    <div className='container'>
      {result}
    </div>
  )
}

export default App
