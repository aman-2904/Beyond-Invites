// src/pages/Ecom/ProductList.jsx
import React from "react";
import ProductCard from "./ProductCard";
import products from "../../data/products";

const ProductList = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;