import HeroSection from './components/HeroSection';
import SquareCard from './components/SquareCard';
import RectangleCard from './components/RectangleCard';
import './App.css';
// Cada object es una tarjeta
const cards = [
  {
    image: 'https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?w=800&q=80&auto=format&fit=crop',
    title: 'Become a Dasher',
    description: 'As a delivery driver, make money and work on your schedule. Sign up in minutes.',
    linkText: 'Start earning',
  },
  {
    image: 'https://images.unsplash.com/photo-1633414654227-2b5ea828b3ef?w=800&q=80&auto=format&fit=crop',
    title: 'Become a merchant',
    description: 'Attract new customers and grow sales, starting with 0% commissions up to 30 days.',
    linkText: 'Sign up',
  },
  {
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=80&auto=format&fit=crop',
    title: '$0 delivery with DashPass',
    description: "Members get a $0 delivery fee on DashPass orders, 5% back on pickup orders, and so much more. Plus, it's free for 30 days.",
  },
  {
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80&auto=format&fit=crop',
    title: 'Everything you crave',
    description: "Get a slice of pizza or the whole pie delivered, or pick up house lo mein from the Chinese takeout spot you've been meaning to try.",
  },
];

function App() {
  return (
    <>
      {/* Sección de arriba */}
      <HeroSection />

      {/* Tarjetas */}
      <div className="cards-grid">
        {/* Por cada card del array, creamos una SquareCard */}
        {cards.map((card) => (
          <SquareCard
            key={card.title}
            image={card.image}
            title={card.title}
            description={card.description}
            linkText={card.linkText}
          />
        ))}
      </div>

      {/* Tarjeta ancha de abajo */}
      <RectangleCard
       image="https://images.unsplash.com/photo-1664802460256-5e1ea9edea42?w=1600&q=80&auto=format&fit=crop"
        title="Fresh groceries, delivered"
        description="Shop from home and fill your cart with fresh produce, frozen entrees, deli delights and more."
        linkText="Shop groceries"
      />
    </>
  );
}

export default App;