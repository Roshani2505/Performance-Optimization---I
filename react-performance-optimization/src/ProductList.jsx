function ProductList({ products, onProductSelect }) {
  console.log("ProductList rendered");

  return (
    <div>
      <h3>Product List</h3>
      <ul>
        {products.slice(0, 5).map((product) => (
          <li key={product.id}>
            {product.name} - ₹{product.price}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => onProductSelect(product)}
            >
              Select
            </button>
          </li>
        ))}
      </ul>
      <p>(Showing only first 5 products)</p>
    </div>
  );
}

export default ProductList;
