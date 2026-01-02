export default function ProductTable({ products, setEditProduct }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>${p.price}</td>
            <td>{p.category}</td>
            <td>{p.stock}</td>
            <td>{p.description}</td>
            <td>
              <button onClick={() => setEditProduct(p)}>Edit</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
