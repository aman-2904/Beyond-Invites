// src/pages/Ecom/ProductCard.jsx
import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition transform hover:-translate-y-2 w-[315px] mt-10 bg-white cursor-pointer">
        <div className="relative">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[407px] w-[321px] object-cover"
          />
          {product.badge && (
            <span className="absolute top-2 left-2 bg-white text-xs font-semibold px-2 py-1 rounded">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-2">
          <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
          <p className="text-xs text-gray-500">By {product.shop}</p>

          {/* Price and Discount */}
          <div className="flex items-center gap-2 mt-1">
            <span className="font-semibold">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="line-through text-gray-400 text-sm">
                  ₹{product.originalPrice}
                </span>
                <span className="text-green-600 text-sm">
                  {product.discount}% off
                </span>
              </>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center text-xs text-gray-600 mt-1">
            <FaStar className="text-yellow-500" />
            <span className="ml-1">
              {product.rating} ({product.reviews})
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-2 flex flex-col gap-2">
            <button className="w-full bg-gradient-to-r from-[#dca751] to-[#c7944c] hover:bg-gray-200 py-1 rounded-full text-sm font-medium ">
              + Add to cart
            </button>
            <button className="w-full bg-gray-50 hover:bg-gray-100 py-1 rounded text-sm text-blue-600 font-medium">
              More like this →
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
