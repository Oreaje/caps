export default function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold text-green-600">
        Payment Successful 🎉
      </h1>
    </div>
  );
}

// import React from "react";

// const Success = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-green-600 mb-6">Payment Successful!</h1>
//       <p className="text-gray-600">Thank you for your purchase.</p>
//     </div>
//   );
// };

// export default Success;

// import { useLocation, Link } from "react-router-dom";

// export default function Success() {
//   const location = useLocation();
//   const ref = location.state?.ref || "N/A";

//   return (
//     <div className="text-center mt-20">
//       <h2>Payment Successful ✅</h2>
//       <p>Reference: {ref}</p>
//       <Link
//         to="/"
//         className="mt-4 inline-block bg-black text-white px-6 py-2 rounded"
//       >
//         Continue Shopping
//       </Link>
//     </div>
//   );
// }
