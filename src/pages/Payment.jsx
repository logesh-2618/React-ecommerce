// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";

// const Payment = () => {
//   const location = useLocation();
//   const product = location.state;

//   const [method, setMethod] = useState("");
//   const [message, setMessage] = useState(""); // ✅ NEW STATE

//   const handleOrder = () => {
//     if (!method) {
//       setMessage("⚠️ Please select a payment method");
//       return;
//     }

//     if (method === "cod") {
//       setMessage("✅ Order placed successfully! Pay on delivery 🚚");
//     } else {
//       setMessage("✅ Payment successful via UPI 🎉");
//     }
//   };

//   return (
//     <div className="container text-center my-5">
//       <h2>Payment Page</h2>

//       {/* Product Info */}
//       {product && (
//         <div className="card p-3 my-3">
//           <h4>{product.title}</h4>
//           <p>{product.price} ₹</p>
//         </div>
//       )}

//       {/* Payment Options */}
//       <div className="my-4">
//         <h4>Select Payment Method</h4>

//         <div className="d-flex justify-content-center gap-4 mt-3">
//           <button
//             className={`btn ${
//               method === "upi" ? "btn-success" : "btn-outline-success"
//             }`}
//             onClick={() => setMethod("upi")}
//           >
//             UPI
//           </button>

//           <button
//             className={`btn ${
//               method === "cod" ? "btn-warning" : "btn-outline-warning"
//             }`}
//             onClick={() => setMethod("cod")}
//           >
//             Cash on Delivery
//           </button>
//         </div>
//       </div>

//       {/* UPI QR */}
//       {method === "upi" && (
//         <div className="my-4">
//           <h5>Scan & Pay</h5>
//           <img
//             src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=logesh@upi&pn=Logesh&cu=INR"
//             alt="QR Code"
//           />
//           <p className="mt-2">UPI ID: logesh@upi</p>
//         </div>
//       )}

//       {/* COD Message */}
//       {method === "cod" && (
//         <div className="alert alert-info mt-4">
//           Pay cash at the time of delivery 🚚
//         </div>
//       )}

//       {/* Place Order Button */}
//       <button className="btn btn-primary mt-4" onClick={handleOrder}>
//         Place Order
//       </button>

//       {/* ✅ MESSAGE SHOWN HERE */}
//       {message && (
//         <div className="alert alert-success mt-4">
//           {message}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Payment;


import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const Payment = () => {
  const location = useLocation();

  // ✅ Handle both single product & multiple products
  const data = location.state;
  const products = Array.isArray(data) ? data : data ? [data] : [];

  const [method, setMethod] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Calculate total price
  const total = products.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  const handleOrder = () => {
    if (!method) {
      setMessage("⚠️ Please select a payment method");
      return;
    }

    if (method === "cod") {
      setMessage("✅ Order placed successfully! Pay on delivery 🚚");
    } else {
      setMessage("✅ Payment successful via UPI 🎉");
    }

    // ✅ Auto clear message after 3 sec
    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="container text-center my-5">
      <h2>Payment Page</h2>

      {/* 🛒 Product List */}
      {products.length > 0 ? (
        <>
          {products.map((item, index) => (
            <div key={index} className="card p-3 my-3">
              <h4>{item.title}</h4>
              <p>{item.price} ₹</p>
            </div>
          ))}

          {/* 💰 Total Price */}
          <h4 className="mt-3">Total Amount: ₹{total}</h4>
        </>
      ) : (
        <h5>No product selected</h5>
      )}

      {/* 💳 Payment Options */}
      <div className="my-4">
        <h4>Select Payment Method</h4>

        <div className="d-flex justify-content-center gap-4 mt-3">
          <button
            className={`btn ${
              method === "upi" ? "btn-success" : "btn-outline-success"
            }`}
            onClick={() => setMethod("upi")}
          >
            UPI
          </button>

          <button
            className={`btn ${
              method === "cod" ? "btn-warning" : "btn-outline-warning"
            }`}
            onClick={() => setMethod("cod")}
          >
            Cash on Delivery
          </button>
        </div>
      </div>

      {/* 📱 UPI QR Code */}
      {method === "upi" && (
        <div className="my-4">
          <h5>Scan & Pay</h5>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=logesh@upi&pn=Logesh&am=${total}&cu=INR`}
            alt="QR Code"
          />
          <p className="mt-2">UPI ID: logesh@upi</p>
        </div>
      )}

      {/* 🚚 COD Info */}
      {method === "cod" && (
        <div className="alert alert-info mt-4">
          Pay cash at the time of delivery 🚚
        </div>
      )}

      {/* ✅ Place Order */}
      <button className="btn btn-primary mt-4" onClick={handleOrder}>
        Place Order
      </button>

      {/* 🎉 Success Message */}
      {message && (
        <div className="alert alert-success mt-4">{message}</div>
      )}
    </div>
  );
};

export default Payment;