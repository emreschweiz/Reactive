export default function ProductCard({ image, title, price, sale }) {
  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <img src={image} alt={title} />
      </div>
      <h4>{title}</h4>
      <p className="price">
        <span>{price}</span> / {sale}
      </p>
      <button className="btn-cart">ADD TO CART</button>
    </div>
  );
}
