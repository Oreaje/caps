export default function Cart() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">Cart Page (Coming Soon)</h1>
    </div>
  );
}

// import React from "react";

// const Cart = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-brandBlue mb-6">Your Cart</h1>
//       <p className="text-gray-600">Cart items will be shown here.</p>
//     </div>
//   );
// };

// export default Cart;


// import { useCartStore } from "../store/cartStore";
// import { Link } from "react-router-dom";

// export default function Cart() {
//   const cart = useCartStore((state) => state.cart);
//   const subtotal = useCartStore((state) => state.subtotal);
//   const vat = useCartStore((state) => state.vat);
//   const total = useCartStore((state) => state.total);
//   const removeItem = useCartStore((state) => state.removeItem);
//   const increaseQty = useCartStore((state) => state.increaseQty);
//   const decreaseQty = useCartStore((state) => state.decreaseQty);

//   if (cart.length === 0)
//     return (
//       <div className="text-center mt-20">
//         <h2>Your cart is empty 😔</h2>
//         <Link
//           to="/"
//           className="mt-4 inline-block bg-black text-white px-6 py-2 rounded"
//         >
//           Continue Shopping
//         </Link>
//       </div>
//     );

//   return (
//     <div className="space-y-4">
//       {cart.map((item) => (
//         <div key={item.id} className="flex items-center gap-4 border p-2 rounded">
//           <img src={item.image} alt={item.name} width={80} />
//           <div className="flex-1">
//             <h3>{item.name}</h3>
//             <p>₦{item.price.toLocaleString()}</p>
//             <div className="flex items-center gap-2 mt-1">
//               <button onClick={() => decreaseQty(item.id)}>-</button>
//               <span>{item.quantity}</span>
//               <button onClick={() => increaseQty(item.id)}>+</button>
//               <button onClick={() => removeItem(item.id)}>Remove</button>
//             </div>
//           </div>
//         </div>
//       ))}

//       <div className="mt-4 border-t pt-4">
//         <p>Subtotal: ₦{subtotal().toLocaleString()}</p>
//         <p>VAT 7.5%: ₦{vat().toLocaleString()}</p>
//         <h3>Total: ₦{total().toLocaleString()}</h3>
//         <Link
//           to="/checkout"
//           className="mt-2 inline-block bg-black text-white px-6 py-2 rounded"
//         >
//           Checkout
//         </Link>
//       </div>
//     </div>
//   );
// }
