import { useDispatch, useSelector } from "react-redux";
import { useParams, Link, useNavigate } from "react-router-dom";
import { asyncDeleteProduct } from "../store/actions/productAction";
import { asyncUpdateUser } from "../store/actions/userAction";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);

  const product = products.find((p) => p.id == id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white">
          Product Not Found
        </h1>
      </div>
    );
  }

  const AddtoCartHandler = (product) => {
    if (!users) return;

    const copyuser = {
      ...users,
      cart: [...(users.cart || [])],
    };

    const index = copyuser.cart.findIndex(
      (c) => c.product.id == product.id
    );

    if (index === -1) {
      copyuser.cart.push({
        product,
        quantity: 1,
      });
    } else {
      copyuser.cart[index] = {
        product,
        quantity: copyuser.cart[index].quantity + 1
      }
    }

    dispatch(asyncUpdateUser(copyuser, users.id));
    navigate("/cart")
  };

  const DeleteHandler = async () => {
    await dispatch(asyncDeleteProduct(id));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-6 py-10">
      <div className="max-w-6xl w-full bg-gray-900 rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2">
        {/* Image */}
        <div className="bg-white flex items-center justify-center p-10">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[450px] object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* Details */}
        <div className="p-10 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-white mt-5">
              {product.title}
            </h1>

            <p className="text-gray-400 leading-7 mt-6">
              {product.description}
            </p>

            <h2 className="text-5xl font-bold text-green-400 mt-8">
              ₹ {product.price}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
            {users?.isAdmin ? (
              <>
                <Link
                  to={`/admin/update-product/${id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-center py-3 rounded-lg font-semibold text-white transition"
                >
                  Edit
                </Link>

                <button
                  onClick={DeleteHandler}
                  className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold text-white transition"
                >
                  Delete
                </button>

                <Link
                  to="/"
                  className="bg-gray-700 hover:bg-gray-600 text-center py-3 rounded-lg font-semibold text-white transition"
                >
                  Back
                </Link>
              </>
            ) : (
              <>
                <button
                  onClick={() => AddtoCartHandler(product)}
                  className="sm:col-span-2 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold text-white transition"
                >
                  🛒 Add to Cart
                </button>

                <Link
                  to="/"
                  className="bg-gray-700 hover:bg-gray-600 text-center py-3 rounded-lg font-semibold text-white transition"
                >
                  Back
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;