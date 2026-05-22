const db = require("./db");

const sampleMenu = [
  {
    id: 1,
    name: "Midnight Espresso",
    description: "Rich, bold espresso with a velvet crema and a hint of roasted caramel.",
    price: "₹149",
    image_url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Rose Latte",
    description: "Silky latte infused with rose petals and a soft floral aroma.",
    price: "₹179",
    image_url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Smoky Chai Brûlée",
    description: "A warm chai twist finished with caramelized sugar and smoky spice.",
    price: "₹159",
    image_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
  }
];

async function getMenuItems() {
  try {
    const [rows] = await db.query("SELECT id, name, description, price, image_url FROM menu_items");
    return rows.length ? rows : sampleMenu;
  } catch (error) {
    return sampleMenu;
  }
}

module.exports = {
  getMenuItems,
  sampleMenu
};
