import coffeeImage from "../assets/images/coffee.jpg";
import cappuccinoImage from "../assets/images/cappuccino.jpg";
import brownieImage from "../assets/images/brownie.jpg";
import masalaChaiImage from "../assets/images/masala-chai.jpg";
import pastaImage from "../assets/images/pasta.jpg";
import sandwichImage from "../assets/images/sandwich.jpg";
import foodImage from "../assets/images/food.jpg";

export const menuItems = [
  {
    id: 1,
    name: "Classic Coffee",
    category: "Coffee",
    description: "Freshly brewed coffee with a rich and smooth flavour.",
    price: 120,
    image: coffeeImage,
  },
  {
    id: 2,
    name: "Musafir Cappuccino",
    category: "Coffee",
    description: "Espresso with steamed milk and a soft foam finish.",
    price: 180,
    image: cappuccinoImage,
  },
  {
    id: 3,
    name: "Chocolate Brownie",
    category: "Desserts",
    description: "Warm chocolate brownie with a rich fudgy centre.",
    price: 140,
    image: brownieImage,
  },
  {
    id: 4,
    name: "Masala Chai",
    category: "Tea",
    description: "Indian tea infused with aromatic spices.",
    price: 80,
    image: masalaChaiImage,
  },
  {
    id: 5,
    name: "Creamy White Pasta",
    category: "Main Course",
    description: "Creamy pasta prepared with herbs and vegetables.",
    price: 280,
    image: pastaImage,
  },
  {
    id: 6,
    name: "Paneer Sandwich",
    category: "Snacks",
    description: "Grilled sandwich filled with spicy paneer.",
    price: 220,
    image: sandwichImage,
  },
  {
    id: 7,
    name: "Musafir Special",
    category: "Special Food",
    description: "Our chef’s special dish prepared with fresh ingredients.",
    price: 320,
    image: foodImage,
  },
];
