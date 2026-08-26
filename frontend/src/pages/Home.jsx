import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Home = () => {
  const user = useSelector((state) => state.userReducer.users)
  return (
    <div className="bg-gray-900 text-white">

      <section className="min-h-[85vh] flex flex-col md:flex-row items-center justify-between px-10 lg:px-24 py-16">

        <div className="md:w-1/2 space-y-6">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Discover the
            <span className="text-blue-500"> Best Products</span>
          </h1>

          <p className="text-gray-400 text-lg">
            Shop premium electronics, fashion, jewellery and much more
            at unbeatable prices.
          </p>

          <div className="flex gap-5">
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-lg text-lg font-semibold transition"
            >
              Shop ................................
            </Link>

            <Link
              to="/register"
              className="border border-gray-500 hover:border-blue-500 px-7 py-3 rounded-lg text-lg transition"
            >
              Join Us
            </Link>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center mt-12 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
            alt="Shopping"
            className="rounded-2xl shadow-2xl w-125"
          />
        </div>
      </section>

      {/* Categories */}

      <section className="px-10 lg:px-24 py-20">

        <h2 className="text-4xl font-bold text-center mb-14">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {[
            {
              title: "Electronics",
              emoji: "💻",
            },
            {
              title: "Men's Clothing",
              emoji: "👔",
            },
            {
              title: "Women's Clothing",
              emoji: "👗",
            },
            {
              title: "Jewellery",
              emoji: "💎",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-gray-800 rounded-xl p-8 text-center hover:bg-blue-600 transition cursor-pointer"
            >
              <div className="text-6xl">{item.emoji}</div>

              <h3 className="mt-6 text-2xl font-semibold">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}

      <section className="bg-gray-800 py-20 px-10 lg:px-24">

        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-gray-900 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold mb-4">
              🚚 Fast Delivery
            </h3>

            <p className="text-gray-400">
              Get your favourite products delivered safely and quickly.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold mb-4">
              🔒 Secure Payments
            </h3>

            <p className="text-gray-400">
              100% secure transactions with trusted payment methods.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl">
            <h3 className="text-2xl font-semibold mb-4">
              ⭐ Premium Quality
            </h3>

            <p className="text-gray-400">
              Carefully selected products with the best quality.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="py-20 text-center">

        <h2 className="text-5xl font-bold">
          Ready to Shop?
        </h2>

        <p className="text-gray-400 mt-5 text-lg">
          Explore thousands of amazing products today.
        </p>

        <Link
          to="/login"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-lg text-xl font-semibold transition"
        >
          Explore Products
        </Link>

      </section>

    </div>
  );
};

export default Home;