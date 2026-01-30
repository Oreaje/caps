import { useState } from "react";

export default function ProductCard({ product, onAddToCart }) {
  // Parse images safely
  let images = [];
  try {
    const parsed = product.images ? JSON.parse(product.images) : [];
    images = Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    images = [];
  }

  const displayImages = images.length ? images : ["https://placehold.co/300x300"];
  const [mainImage, setMainImage] = useState(displayImages[0]);

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4 w-64">
      {/* Main Image */}
      <img
        src={mainImage}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-2"
      />

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-2 mb-2">
          {displayImages.slice(1).map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name} ${idx + 2}`}
              className="w-16 h-16 object-cover rounded border cursor-pointer"
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>
      )}

      {/* Product Info */}
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-gray-600 text-sm mb-2">₦{product.price}</p>

      {/* Add to Cart */}
      <button
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        onClick={() => onAddToCart && onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}


// export default function ProductCard({ product }) {
//   // Parse images from API (string → array)
//   const images = product.images ? JSON.parse(product.images) : [];

//   // Fallback image if none
//   const displayImages = images.length ? images : ["https://placehold.co/300x300"];

//   return (
//     <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
//       {/* Main image */}
//       <img
//         src={displayImages[0]}
//         alt={product.name}
//         className="w-full h-48 object-cover rounded mb-2"
//       />

//       {/* Thumbnail gallery for additional images */}
//       {displayImages.length > 1 && (
//         <div className="flex gap-2 mb-2">
//           {displayImages.slice(1).map((img, idx) => (
//             <img
//               key={idx}
//               src={img}
//               alt={`${product.name} ${idx + 2}`}
//               className="w-16 h-16 object-cover rounded border"
//             />
//           ))}
//         </div>
//       )}

//       {/* Product info */}
//       <h2 className="font-semibold text-lg">{product.name}</h2>
//       <p className="text-gray-600 text-sm mb-2">₦{product.price}</p>

//       {/* Add to Cart button */}
//       <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
//         Add to Cart
//       </button>
//     </div>
//   );
// }


// export default function ProductCard({ product }) {
//   const images = product.images ? JSON.parse(product.images) : [];

//   return (
//     <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
//       <img
//         src={images[0] || "https://placehold.co/300x300"}
//         alt={product.name}
//         className="w-full h-48 object-cover rounded mb-3"
//       />

//       <h2 className="font-semibold text-lg">{product.name}</h2>

//       <p className="text-gray-600 text-sm mb-2">
//         ₦{product.price}
//       </p>

//       <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
//         Add to Cart
//       </button>
//     </div>
//   );
// }

// import React from "react";

// const ProductCard = ({ product }) => {
//   const imageUrl = JSON.parse(product.images)[0]; // your API returns images as stringified array
//   return (
//     <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
//       <img src={imageUrl} alt={product.name} className="w-full h-48 object-cover" />
//       <div className="p-4">
//         <h2 className="text-lg font-semibold text-brandBlue">{product.name}</h2>
//         <p className="text-gray-600 text-sm">{product.description}</p>
//         <div className="mt-2 flex items-center justify-between">
//           <span className="text-brandGold font-bold">${product.price}</span>
//           {product.quantity === 0 ? (
//             <span className="text-red-500 font-semibold text-sm">Out of Stock</span>
//           ) : (
//             <button className="bg-brandBlue text-white px-3 py-1 rounded hover:bg-blue-700">
//               Add to Cart
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
