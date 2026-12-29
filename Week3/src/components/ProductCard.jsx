function ProductCard({ image, name, price }) {
  return (
    <div>
      <img src={image} alt={name} width="220" height="220" />
      <h3>{name}</h3>
      <p>Price: ₹{price.toLocaleString("en-IN")}</p>
    </div>
  );
}

export default ProductCard;
