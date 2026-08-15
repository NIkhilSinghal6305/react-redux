import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("../pages/Home.jsx"));
const AdminRoute = lazy(() => import("./AdminRoute.jsx"));
const Products = lazy(() => import("../pages/Products.jsx"));
const PageNotFound = lazy(() => import("../PageNotFound.jsx"));
const Register = lazy(() => import("../pages/Register.jsx"));
const ProductDetails = lazy(() => import("../pages/ProductDetails.jsx"));
const Login = lazy(() => import("../pages/Login.jsx"));
const CreateProduct = lazy(() => import("../pages/admin/CreateProduct.jsx"));
const UpdateProduct = lazy(() => import("../pages/admin/UpdateProduct.jsx"));
const UserProfile = lazy(() => import("../pages/user/UserProfile.jsx"));
const Cart = lazy(() => import("../pages/Cart.jsx"));

const Mainroutes = () => {
  const { users } = useSelector((state) => state.userReducer);
  const user = useSelector((state) => state.userReducer.users);
  return (
    <Suspense
    fallback={
      <h1 className="text-center text-5xl">LOADING...</h1>
    }
    >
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
  </Suspense>
  );
};

export default Mainroutes;
