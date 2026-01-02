import { useState } from "react";
import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import "./styles.css";

const initialProducts = [
  { id: 1, name: "Laptop", price: 1000, category: "Electronics", stock: 5, description: "High performance" },
  { id: 2, name: "Shoes", price: 50, category: "Fashion", stock: 20, description: "Comfortable" },
  { id: 3, name: "Phone", price: 700, category: "Electronics", stock: 15, description: "Latest model" },
  { id: 4, name: "Bag", price: 80, category: "Fashion", stock: 10, description: "Stylish" },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("table"); // 'table' or 'card'
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editProduct, setEditProduct] = useState(null);
  const itemsPerPage = 5;

  // Filter products by search term
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  return (
    <div className="container">
      <h1>Product List App</h1>

      <ProductForm
        products={products}
        setProducts={setProducts}
        editProduct={editProduct}
        setEditProduct={setEditProduct}
      />

      <SearchBar setSearchTerm={setSearchTerm} />

      <button className="toggle-btn" onClick={() => setView(view === "table" ? "card" : "table")}>
        Toggle View ({view === "table" ? "Card" : "Table"})
      </button>

      {view === "table" ? (
        <ProductTable products={currentProducts} setEditProduct={setEditProduct} />
      ) : (
        <div className="card-grid">
          {currentProducts.map(product => (
            <ProductCard key={product.id} product={product} setEditProduct={setEditProduct} />
          ))}
        </div>
      )}

      <Pagination
        totalItems={filteredProducts.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;


