export default function ProductCard({ name, price, inStock }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>PKR {price.toLocaleString()}</p>
      <p>{inStock ? 'In Stock' : 'Out of Stock'}</p>
    </article>
  );
}
