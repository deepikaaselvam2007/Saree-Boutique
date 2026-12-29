
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Royal Blue Kanchipuram Silk Saree", price: 12500, image: "/images/blue-saree.jpg" },
  { id: 2, name: "Maroon Bridal Silk Saree", price: 14999, image: "/images/maroon-saree.jpg" },
  { id: 3, name: "Lavender Soft Silk Saree", price: 6800, image: "/images/lavender-saree.jpg" },
  { id: 4, name: "Emerald Green Traditional Saree", price: 8999, image: "/images/green-saree.jpg" },
  { id: 5, name: "Mustard Yellow Festive Saree", price: 7500, image: "/images/yellow-saree.jpg" },
  { id: 6, name: "Blush Pink Floral Saree", price: 5200, image: "/images/pink-saree.jpg" }
];

function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Welcome to Saree Boutique</h1>
        <p>Explore our beautiful collection of traditional and designer sarees.</p>
      </section>

      <section className="collection" id="products">
        <h2>Our Saree Collection</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </section>

      <section className="info-section" id="about">
        <h2>About Us</h2>
        <p>We bring elegant sarees for every celebration and special occasion.</p>
      </section>

      <section className="info-section" id="contact">
        <h2>Contact</h2>
        <p>Contact Saree Boutique for product enquiries.</p>
      </section>
    </div>
  );
}

export default Home;
