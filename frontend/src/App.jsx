import axios from "axios";

function App() {
  const product = {
    name: "Product Name",
    price: 999,
    image: "https://via.placeholder.com/300",
  };

  const handleBuyNow = async () => {
    try {
      // 1. Create order on backend
      const { data } = await axios.post(
        "http://localhost:3000/api/payments/order",
        {
          amount: product.price,
        }
      );

      if (!data.success) {
        alert("Failed to create payment order");
        return;
      }

      const order = data.order;
      console.log("Order details:", order);

      // 2. Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: product.name,
        description: "Payment for product",
        order_id: order.id,

        handler: function (response) {
          console.log("Payment success:", response);
          alert("Payment Successful!");
        },

        prefill: {
          email: "user@example.com",
          contact: "9876543210",
        },

        theme: {
          color: "#3399cc",
        },
      };

      // 3. Open Razorpay
      const rzp = new window.Razorpay(options);
      console.log(rzp);
      rzp.open();
    } catch (error) {
      console.error("Buy Now Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-8">Hello World</h1>

      <div className="max-w-sm mx-auto bg-white shadow-lg rounded-2xl p-4 border border-gray-200 mt-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover rounded-xl"
        />

        <div className="mt-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {product.name}
          </h3>
          <p className="text-xl font-bold text-blue-600 mt-1">
            ₹ {product.price}
          </p>
        </div>

        <button
          onClick={handleBuyNow}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition-all"
        >
          Buy Now
        </button>
      </div>
    </>
  );
}

export default App;
