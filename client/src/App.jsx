import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Carousel from "./components/Carousel";
import MenuPage from "./MenuPage";

const heroSlides = [
  {
    title: "C Square Cafe",
    subtitle: "A moody, inviting taste of modern coffee culture.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Comfort in Every Sip",
    subtitle: "Signature lattes, aromatic brews, and cozy evenings.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Sweet & Spicy Vibes",
    subtitle: "Cafe treats with a dramatic, delicious twist.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
  }
];

const fallbackMenu = [
  {
    id: 1,
    name: "Midnight Espresso",
    description: "Dark roast espresso layered with silky crema.",
    price: "₹149",
    image_url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Rose Latte",
    description: "Soft floral latte topped with rose petals.",
    price: "₹179",
    image_url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Smoky Chai Brûlée",
    description: "Warm spice blend finished with caramelized sugar.",
    price: "₹159",
    image_url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
  }
];

const galleryImages = [
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
];

const foodHighlights = [
  {
    id: 1,
    title: "Patty Platter",
    description: "Crispy veg, paneer, and chicken patties served hot and flaky.",
    image: "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Signature Shakes",
    description: "Creamy chocolate, mango, and espresso shake favorites.",
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Lemon Tea Twists",
    description: "Zesty lemon tea creations that refresh and energize.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Pizza & Snacks",
    description: "Small bites and pizzas perfect for sharing with friends.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80"
  }
];

const menuItems = [
  { category: "Tea", name: "Normal Tea", price: "₹7 / ₹15", description: "Classic house tea brewed fresh.", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Black Paper Tea", price: "₹15 / ₹25", description: "Strong, savory masala tea.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Regular Tea", price: "₹15 / ₹25", description: "Everyday hot tea with balanced spice.", image: "https://images.unsplash.com/photo-1517586979034-2dd5c1bbe84c?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Kesar Tea", price: "₹30 / ₹50", description: "Saffron infused creamy tea.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Chocolate Tea", price: "₹30 / ₹50", description: "Decadent chocolate flavored tea.", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Zinger Tea", price: "₹15 / ₹30", description: "Spicy ginger tea to warm the senses.", image: "https://images.unsplash.com/photo-1510397980450-68d37e4f2b08?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Elaichi Tea", price: "₹15 / ₹30", description: "Cardamom-infused aromatic tea.", image: "https://images.unsplash.com/photo-1494047163132-9d19f5a8fdee?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Malai Tea", price: "₹25 / ₹50", description: "Creamy smooth tea topped with malai.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Zinger Elaichi Tea", price: "₹30 / ₹60", description: "Ginger and cardamom tea with a kick.", image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Sugarfree Tea", price: "₹15 / ₹30", description: "Light and sweetener-free tea.", image: "https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Tulsi Tea", price: "₹20 / ₹40", description: "Herbal tulsi tea for calm energy.", image: "https://images.unsplash.com/photo-1540420773422-28ce2c061d18?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "C Square Masala Tea", price: "₹30 / ₹60", description: "Signature masala tea blend.", image: "https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "Zinger Tulsi", price: "₹25 / ₹50", description: "Ginger and tulsi herbal infusion.", image: "https://images.unsplash.com/photo-1496015499203-3b0f279be8a1?auto=format&fit=crop&w=900&q=80" },
  { category: "Tea", name: "C Square Special", price: "₹30 / ₹70", description: "Our signature brewed special tea.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { category: "Lemon Tea", name: "Lemon Tea", price: "₹20 / ₹30", description: "Refreshingly zesty lemon tea.", image: "https://images.unsplash.com/photo-1484981138541-3d074aa97716?auto=format&fit=crop&w=900&q=80" },
  { category: "Lemon Tea", name: "Honey Lemon", price: "₹25", description: "Sweet and tangy honey lemon tea.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { category: "Lemon Tea", name: "Zinger Honey Lemon", price: "₹30", description: "Ginger and honey lemon refreshment.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Lemon Tea", name: "Zinger Tulsi", price: "₹30", description: "Herbal tulsi with ginger zing.", image: "https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&w=900&q=80" },
  { category: "Lemon Tea", name: "Tej Pata Tea", price: "₹25", description: "Tangy tej patta flavored tea.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { category: "Lemon Tea", name: "Green Tea", price: "₹35", description: "Healthy green tea with a mild finish.", image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Hot Coffee", price: "₹20 / ₹30", description: "Fresh hot brewed coffee.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Chocolate Coffee", price: "₹25 / ₹35", description: "Rich chocolate coffee treat.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Malai Coffee", price: "₹20 / ₹25", description: "Creamy malai topped coffee.", image: "https://images.unsplash.com/photo-1487718013773-05f4a135e874?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Kesar Coffee", price: "₹30 / ₹50", description: "Saffron infused coffee with warm spice.", image: "https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Hazzelnut Hot Coffee", price: "₹30 / ₹50", description: "Nutty hazelnut coffee delight.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Irish Hot Coffee", price: "₹30 / ₹50", description: "Creamy Irish-style hot coffee.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Black Coffee", price: "₹20", description: "Strong, bold black coffee.", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Strong Coffee", price: "₹25", description: "Pack a punch with this strong brew.", image: "https://images.unsplash.com/photo-1459257831348-f0cdd359235f?auto=format&fit=crop&w=900&q=80" },
  { category: "Coffee", name: "Nutella Latte", price: "₹69", description: "Creamy Nutella latte indulgence.", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Veg Patties", price: "₹55", description: "Crispy vegetable patties fried to perfection.", image: "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Paneer Patties", price: "₹65", description: "Spiced paneer patties with buttery crust.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Chicken Patties", price: "₹75", description: "Juicy chicken patties with spicy filling.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Mushroom Patties", price: "₹65", description: "Earthy mushroom patties with cheesy spice.", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Paneer Wrap", price: "₹75", description: "Soft wrap filled with spiced paneer.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Ring Pizza", price: "₹99", description: "Mini ring pizza perfect for sharing.", image: "https://images.unsplash.com/photo-1548365328-2417d50f4b1b?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Mushroom Roll", price: "₹59", description: "Golden roll packed with mushrooms.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Chicken Roll", price: "₹65", description: "Warm chicken roll with savory sauce.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Paneer Roll", price: "₹69", description: "Soft roll with spicy paneer filling.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Roasted Samosa", price: "₹39", description: "Crispy roasted samosa with tasty filling.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80" },
  { category: "Patties", name: "Being Your Own Choice", price: "₹69 / ₹99", description: "Custom item choice with your preferred flavors.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Cold Coffee", price: "₹69", description: "Classic chilled cold coffee.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Hazzelnut Cold Coffee", price: "₹79", description: "Hazelnut-infused iced coffee.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Irish Cold Coffee", price: "₹79", description: "Smooth Irish-style coffee shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Ice Coffee", price: "₹69", description: "Chilled ice coffee to cool you down.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Butter Scotch Cold Coffee", price: "₹79", description: "Butterscotch cold coffee shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Banana Shake", price: "₹69", description: "Creamy banana shake with fresh fruit.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Rasmalai Shake", price: "₹69", description: "Rasmalai-flavored milkshake delight.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Chocolate Shake", price: "₹79", description: "Rich, thick chocolate shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Mango Shake", price: "₹69", description: "Fresh mango shake with tropical flavor.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Dark Fantasy Shake", price: "₹79", description: "Decadent dark chocolate shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Oreo Shake", price: "₹79", description: "Cookies & cream Oreo shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Oreo Blast", price: "₹119", description: "Extra rich Oreo blast shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Choco Pie Shake", price: "₹79", description: "Creamy choco pie-inspired shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Kitkat Shake", price: "₹79", description: "Crunchy KitKat chocolate shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Blueberry Shake", price: "₹69", description: "Light blueberry milkshake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Black Current Shake", price: "₹69", description: "Tangy black currant shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Strawberry Shake", price: "₹69", description: "Sweet strawberry shake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Shake", name: "Kesar Badam Shake", price: "₹79", description: "Saffron almond milkshake.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Blue Lagoon", price: "₹59", description: "Refreshing blue mocktail.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Mint Mojito", price: "₹69", description: "Classic mint mojito with fizz.", image: "https://images.unsplash.com/photo-1562967916-eb82221dfb4e?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Virgin Vanilla", price: "₹69", description: "Smooth vanilla mocktail.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Orange Mojito", price: "₹69", description: "Zesty orange mojito.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Guava Mojito", price: "₹69", description: "Tropical guava mocktail blend.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Masala Thumsup", price: "₹69", description: "Spiced cola mocktail.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Peach Mojito", price: "₹69", description: "Sweet peach mojito.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Green Applo Mojito", price: "₹69", description: "Green apple mojito twist.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Kachha Aam", price: "₹69", description: "Raw mango mocktail with cool spice.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Blueberry Mojito", price: "₹69", description: "Blueberry mint mojito.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Pineapple Paradise Punch", price: "₹69", description: "Pineapple punch mocktail.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Sprite Masala", price: "₹69", description: "Spiced sprite refresher.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Mocktail", name: "Spice Chilli Mojito", price: "₹69", description: "Hot chilli mojito kick.", image: "https://images.unsplash.com/photo-1514516711569-8a6f9f7c6f22?auto=format&fit=crop&w=900&q=80" },
  { category: "Lassi", name: "Lassi", price: "₹49", description: "Classic chilled lassi.", image: "https://images.unsplash.com/photo-1505253212086-8f63f534cca1?auto=format&fit=crop&w=900&q=80" },
  { category: "Lassi", name: "Kulhad Lassi", price: "₹99", description: "Earthen kulhad lassi with a rustic feel.", image: "https://images.unsplash.com/photo-1505253212086-8f63f534cca1?auto=format&fit=crop&w=900&q=80" },
  { category: "Lassi", name: "Rabdi Lassi", price: "₹79", description: "Rich rabdi flavored lassi.", image: "https://images.unsplash.com/photo-1505253212086-8f63f534cca1?auto=format&fit=crop&w=900&q=80" },
  { category: "Lassi", name: "Special Lassi", price: "₹119", description: "Signature special lassi treat.", image: "https://images.unsplash.com/photo-1505253212086-8f63f534cca1?auto=format&fit=crop&w=900&q=80" },
  { category: "Hot Milk", name: "Hot Chocolate", price: "₹49", description: "Warm chocolate milk for cozy evenings.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Hot Milk", name: "Oreo Hot Chocolate", price: "₹79", description: "Creamy Oreo hot chocolate.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Hot Milk", name: "Haldi Milk", price: "₹79", description: "Golden turmeric milk.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Hot Milk", name: "Kesar Milk", price: "₹119", description: "Saffron milk with sweet aroma.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Hot Milk", name: "Hot Horlicks", price: "₹99", description: "Classic hot Horlicks.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { category: "Hot Milk", name: "Hot Bonvita", price: "₹79", description: "Nutty hot Bonvita.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" }
];

const socialUrl = "https://instagram.com/C_SQUARE143";

function Home() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/menu/")
      .then((response) => response.json())
      .then((data) => {
        setMenu(data);
      })
      .catch(() => {
        setMenu(fallbackMenu);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="header-brand">
          <div className="logo-mark">C</div>
          <div>
            <strong>C Square Cafe</strong>
            <span>Nandan Vihar, Patia</span>
          </div>
        </div>
        <nav className="site-nav">
          <Link to="/menu">Full Menu</Link>
          <a href="#food">Food</a>
          <a href="#about">About</a>
          <a href="#location">Location</a>
          <a href={socialUrl} target="_blank" rel="noreferrer">Instagram</a>
        </nav>
      </header>

      <header className="hero-header">
        <div className="hero-copy">
          <p className="eyebrow">Moody coffee lounge</p>
          <h1>C Square Cafe</h1>
          <p>Discover bold espresso, artisan pastries, and a taste of dramatic elegance in the heart of Patia, Bhubaneswar.</p>
          <a className="primary-button" href="#location">Find Us</a>
        </div>
      </header>

      <section className="carousel-section">
        <Carousel slides={heroSlides} />
      </section>

      <section id="menu" className="menu-section">
        <div className="section-heading">
          <span>Menu highlights</span>
          <h2>Crafted for every mood</h2>
        </div>
        {loading ? (
          <div className="loading">Loading menu...</div>
        ) : (
          <div className="menu-grid">
            {menu.map((item) => (
              <article key={item.id} className="menu-card">
                <img src={item.image_url} alt={item.name} />
                <div className="menu-copy">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>{item.price}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="food" className="food-section">
        <div className="section-heading">
          <span>Food Fiesta</span>
          <h2>Explore our best cafe bites</h2>
        </div>
        <div className="food-feature">
          <div className="food-feature-copy">
            <h3>All your favorite cafe foods are available</h3>
            <p>
              From spicy patties and hot coffees to creamy shakes and dessert pizzas, our food section brings every craving to life.
              Enjoy tasty, fast-casual dishes designed for sharing and enjoying in a cozy cafe atmosphere.
            </p>
          </div>
          <div className="food-feature-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80')" }} />
        </div>
        <div className="food-grid">
          {foodHighlights.map((item) => (
            <article key={item.id} className="food-card">
              <img src={item.image} alt={item.title} />
              <div className="food-copy">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-copy">
          <h2>Moody & inviting</h2>
          <p>
            C Square Cafe is a boutique coffee destination in Nandan Vihar, Patia, designed around rich espresso, premium desserts and a warm contemporary ambiance.
            We serve beautifully curated signature drinks with a modern cafe experience that feels like home.
          </p>
          <div className="about-highlights">
            <div>
              <strong>City-side comfort</strong>
              <p>Warm interiors, calm corners, and free Wi-Fi for a relaxed visit.</p>
            </div>
            <div>
              <strong>Local favourite</strong>
              <p>Popular with young professionals and couples exploring Patia.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="location-section">
        <div className="section-heading">
          <span>Visit us</span>
          <h2>Central Patia cafe destination</h2>
        </div>
        <div className="location-grid">
          <div className="location-card">
            <h3>Location & Contact</h3>
            <p>C Square Cafe</p>
            <p>Nandan Vihar, Near Patia Square, Bhubaneswar, Odisha</p>
            <p>Open daily: 3:30 AM – 11:30 PM</p>
            <p>Phone: +91 7894438047</p>
            <p>Email: csquarecafe.2026@gmail.com</p>
            <p>Owner: M.R.Moharana</p>
          </div>
          <div className="map-card">
            <iframe
              title="C Square Cafe location"
              src="https://maps.google.com/maps?q=C%20Square%20Cafe%20Nandan%20Vihar%20Patia%20Bhubaneswar&output=embed"
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((src, index) => (
            <div key={index} className="gallery-item" style={{ backgroundImage: `url(${src})` }} />
          ))}
        </div>

        <div className="social-section">
          <div className="social-card">
            <span className="social-badge">Instagram</span>
            <h3>Join our Instagram community</h3>
            <p>
              Follow <strong>@C_SQUARE143</strong> for cafe highlights, new menu drops, live stories, and exclusive offers.
            </p>
            <a
              href={socialUrl}
              target="_blank"
              rel="noreferrer"
              className="social-button"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>C Square Cafe</strong>
            <p>Nandan Vihar, Patia, Bhubaneswar</p>
          </div>
          <p>Experience dramatic specialty coffee, a stylish lounge feel, and handcrafted desserts.</p>
        </div>
        <p>© 2026 C Square Cafe •</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage items={menuItems} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
