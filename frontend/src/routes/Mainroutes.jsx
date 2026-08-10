import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Products from "../pages/Products.jsx";
import Register from "../pages/Register.jsx";
import Login from "../pages/Login.jsx";
import CreateProduct from "../pages/admin/CreateProduct.jsx";
import UpdateProduct from "../pages/admin/UpdateProduct.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import PageNotFound from "../PageNotFound.jsx";
import AdminRoute from "./AdminRoute.jsx";
import { useSelector } from "react-redux";
import UserProfile from "../pages/user/UserProfile.jsx";
import Cart from "../pages/Cart.jsx";

const Mainroutes = () => {
  const { users } = useSelector((state) => state.userReducer);
  const user = useSelector((state) => state.userReducer.users);
  return (
    <Routes>
      <Route path="/" element={users ? <Products /> : <Home />} />
      <Route path="/register" element={<Register />} />
      {!user && <Route path="/login" element={<Login />} />}
      {user && !user.isAdmin && <Route path="/cart" element={<Cart />} />}
      <Route
        path="/admin/create-product"
        element={
          <AdminRoute>
            <CreateProduct />
          </AdminRoute>
        }
      />
      <Route path="/product-details/:id" element={<ProductDetails />} />

      <Route
        path="/admin/update-product/:id"
        element={
          <AdminRoute>
            <UpdateProduct />
          </AdminRoute>
        }
      />
      <Route path="/user-profile" element={<UserProfile />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Mainroutes;
