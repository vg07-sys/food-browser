const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

const foods = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Sushi Platter",
    category: "Japanese",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Chicken Biryani",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Beef Tacos",
    category: "Mexican",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Caesar Salad",
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1624353368356-3b6014c16a7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Pad Thai",
    category: "Thai",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Greek Gyro",
    category: "Mediterranean",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b46e103?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    name: "Butter Chicken",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    name: "Ramen Bowl",
    category: "Japanese",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d73f2b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    name: "Avocado Toast",
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    name: "Cheeseburger",
    category: "American",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
  }
];

app.get("/foods", (req, res) => {
  res.json(foods);
});

app.listen(PORT, () => {
  console.log(`Food API running at http://localhost:${PORT}/foods`);
});
