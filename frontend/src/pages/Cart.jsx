import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncUpdateUser } from "../store/actions/userAction";

const Cart = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userReducer.users);

  if (!user) {
    return <div className="text-center text-white mt-10">Loading...</div>;
  }

  const increaseQuantity = (product, index) => {
    const copyUser = {
      ...user,
      cart: [...user.cart],
    };

    copyUser.cart[index] = {
      ...product,
      quantity: copyUser.cart[index].quantity + 1,
    };
    console.log(copyUser);

    dispatch(asyncUpdateUser(copyUser, user.id));
  };

  const decreaseQuantity = (product, index) => {
    const copyUser = {
      ...user,
      cart: [...user.cart],
    };

    if (copyUser.cart[index].quantity > 1) {
      copyUser.cart[index] = {
        ...product,
        quantity: copyUser.cart[index].quantity - 1,
      };
    } else {
      copyUser.cart.splice(index, 1);
    }
    console.log(copyUser);

    dispatch(asyncUpdateUser(copyUser, user.id));
  };

  const cartRemoveHandler = (id) => {
    const copyUser = {
      ...user,
      cart: user.cart.filter((item) => item.product.id != id),
    };

    dispatch(asyncUpdateUser(copyUser, user.id));
  };

  const cartItems = user.cart.map((item, index) => (
    <div
      key={item.product.id}
      className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 flex flex-col md:flex-row"
    >
      <div className="bg-white md:w-72 h-72 flex items-center justify-center p-6">
        <img
          src={item.product.image}
          alt={item.product.title}
          className="h-full object-contain"
        />
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseQuantity(item, index)}
                className="w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 text-white text-xl font-bold"
              >
                -
              </button>

              <span className="text-white text-xl font-bold">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQuantity(item, index)}
                className="w-9 h-9 rounded-full bg-green-600 hover:bg-green-700 text-white text-xl font-bold"
              >
                +
              </button>
            </div>

            <span className="text-3xl font-bold text-green-400">
              ₹ {item.product.price}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white mt-5">
            {item.product.title}
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            {item.product.description}
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <Link
            to={`/product-details/${item.product.id}`}
            className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            View Details
          </Link>

          <button
            onClick={() => cartRemoveHandler(item.product.id)}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <h1 className="text-4xl font-bold text-white mb-10 text-center">
        🛒 My Cart
      </h1>

      <div className="max-w-6xl mx-auto flex flex-col gap-8">{cartItems}</div>
    </div>
  );
};

export default Cart;
