import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axiosconfig";
import InfiniteScroll from "react-infinite-scroll-component";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/products");
      setProducts(data.slice(0, 6));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <h1 className="text-3xl text-white font-bold">
          No Products Found
        </h1>
      </div>
    );
  }

  return (

    
    <div className="min-h-screen bg-gray-950 py-10 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white">
            Featured Products
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            Discover our latest collection
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="bg-white h-72 flex items-center justify-center p-6">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col">
                <span className="self-start bg-blue-600 text-white text-xs px-3 py-1 rounded-full mb-4">
                  {product.category}
                </span>

                <h2 className="text-white text-xl font-semibold h-16 overflow-hidden">
                  {product.title}
                </h2>

                <p className="text-green-400 text-3xl font-bold mt-4">
                  ₹ {product.price}
                </p>

                <p className="text-gray-400 text-sm mt-4 h-20 overflow-hidden">
                  {product.description}
                </p>

                <Link
                  to={`/product-details/${product.id}`}
                  className="mt-6 bg-blue-600 hover:bg-blue-700 text-center text-white py-3 rounded-lg font-semibold transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;