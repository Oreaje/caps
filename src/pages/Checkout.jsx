export default function Checkout() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">Checkout Page</h1>
    </div>
  );
}

// import React from "react";

// const Checkout = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-brandBlue mb-6">Checkout</h1>
//       <p className="text-gray-600">Checkout form will go here.</p>
//     </div>
//   );
// };

// export default Checkout;

// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { useCartStore } from "../store/cartStore";
// import { payWithPaystack } from "../utils/paystack";
// import { useNavigate } from "react-router-dom";

// const schema = z.object({
//   name: z.string().min(3),
//   email: z.string().email(),
// });

// export default function Checkout() {
//   const { total, clearCart } = useCartStore();
//   const navigate = useNavigate();
//   const { register, handleSubmit } = useForm({
//     resolver: zodResolver(schema),
//   });

//   const onSubmit = (data) => {
//     payWithPaystack({
//       email: data.email,
//       amount: total(),
//       onSuccess: (ref) => {
//         clearCart();
//         navigate("/success", { state: { ref } });
//       },
//       onClose: () => alert("Payment cancelled"),
//     });
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="max-w-md mx-auto space-y-4 mt-10"
//     >
//       <input {...register("name")} placeholder="Full Name" className="w-full p-2 border rounded" />
//       <input {...register("email")} placeholder="Email" className="w-full p-2 border rounded" />
//       <button type="submit" className="w-full bg-black text-white p-2 rounded">
//         Pay Now
//       </button>
//     </form>
//   );
// }
