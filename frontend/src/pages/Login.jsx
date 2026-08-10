import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncLoginUser } from "../store/actions/userAction";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const Loginhandler = (user) => {
    dispatch(asyncLoginUser(user, navigate));
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(Loginhandler)}
        className="w-full max-w-md bg-gray-900 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-4xl">
            🔐
          </div>

          <h1 className="text-4xl font-bold text-white mt-4">
            Welcome Back
          </h1>

          <p className="text-gray-400 mt-2">
            Sign in to continue shopping
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="password"
              placeholder="Enter your password"
              autoComplete="new-password"
              {...register("password", {
                required: "Password is required",
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg transition duration-300"
        >
          Login
        </button>

        <div className="mt-6 text-center">
          <p className="text-gray-400">
            Don't have an account?
          </p>

          <Link
            to="/register"
            className="inline-block mt-2 text-blue-500 hover:text-blue-400 font-semibold"
          >
            Create Account →
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;