import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar, FaCloudDownloadAlt, FaFilePdf, FaPaintBrush } from "react-icons/fa";
import products from "../../data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  const [mainImage, setMainImage] = useState(product.images[0]);

  if (!product) {
    return <h2 className="text-center mt-10">Product not found</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Link to="/ecom" className="text-white bg-gradient-to-r from-[#dca751] to-[#c7944c] px-4 py-1 rounded-full mb-6 inline-block">
        <span className="inline-block transition-transform hover:-translate-x-1">←</span> Back to products
      </Link>

      {/* Product Main Info */}
      <div className="grid md:grid-cols-2 gap-8 mt-6">
        {/* Image Gallery Section */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-4">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.title} thumbnail ${index + 1}`}
                className={`w-20 h-24 object-cover rounded-md cursor-pointer ${
                  mainImage === img ? 'border-2 border-yellow-600' : 'border'
                }`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
          <img
            src={mainImage}
            alt={product.title}
            className="w-[321px] h-[507px] object-cover rounded-lg shadow"
          />
        </div>

        {/* Product Details Section */}
        <div>
          {product.badge && (
            <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded">
              {product.badge}
            </span>
          )}
          <h1 className="text-2xl font-bold mt-2">{product.title}</h1>
          <p className="text-sm text-gray-600">By {product.shop}</p>

          <div className="flex items-center text-sm mt-2">
            <FaStar className="text-yellow-500" />
            <span className="ml-1">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-2xl font-bold">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="line-through text-gray-400">
                  ₹{product.originalPrice}
                </span>
                <span className="text-green-600">{product.discount}% off</span>
              </>
            )}
          </div>

          <button className="mt-4 w-full bg-gradient-to-r from-[#dca751] to-[#c7944c] py-2 rounded-full text-white font-medium">
            Add to Cart
          </button>
          
          {/* Digital Download Button */}
          <a
            href={product.details.pdfUrl}
            download
            className="mt-2 w-full block text-center bg-gray-100 py-2 rounded-full text-gray-800 font-medium hover:bg-gray-200"
          >
            Download Sample PDF
          </a>
          
          {/* --- Item Details Section --- */}
          <div className="mt-8 border-t pt-6">
             <h3 className="font-bold text-lg">Item details</h3>
             <div className="text-sm text-gray-700 mt-4 space-y-3">
                <div className="flex items-center gap-3">
                    <FaPaintBrush className="text-gray-500"/>
                    <span>Designed by {product.shop}</span>
                </div>
                <div className="flex items-center gap-3">
                    <FaCloudDownloadAlt className="text-gray-500"/>
                    <span>Digital download</span>
                </div>
                <div className="flex items-center gap-3">
                    <FaFilePdf className="text-gray-500"/>
                    <span>Digital file type(s): {product.details.fileTypes}</span>
                </div>
             </div>
             
             <p className="mt-6 text-sm text-gray-800 leading-relaxed">{product.details.description}</p>
             
             <div className="mt-6">
                <h4 className="font-semibold">🛍️ WHAT YOU GET:</h4>
                <ul className="list-none mt-2 space-y-1 text-sm text-gray-700">
                    {product.details.whatYouGet.map((item, i) => <li key={i}>✔ {item}</li>)}
                </ul>
             </div>

             <div className="mt-6">
                <h4 className="font-semibold">💡 HOW TO USE:</h4>
                <ul className="list-none mt-2 space-y-1 text-sm text-gray-700">
                    {product.details.howToUse.map((item, i) => <li key={i}>- {item}</li>)}
                </ul>
             </div>

             <div className="mt-6">
                <h4 className="font-semibold">🚀 IMPORTANT NOTE:</h4>
                <p className="mt-2 text-sm text-gray-700">{product.details.importantNote}</p>
             </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-20">
        {/* ... */}
      </div>
    </div>
  );
};

export default ProductDetail;