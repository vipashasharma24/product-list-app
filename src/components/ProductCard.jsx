export default function ProductCard({ product, setEditProduct }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description}</p>
      <button onClick={() => setEditProduct(product)}>Edit</button>
    </div>
  );
}
