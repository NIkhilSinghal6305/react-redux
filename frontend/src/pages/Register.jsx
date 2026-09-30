import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncUserRegister } from "../store/actions/userAction";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const Registerhandler = (user) => {
    user.id = nanoid();
    user.isAdmin = false;
    user.cart = [];

    dispatch(asyncUserRegister(user, navigate));
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit(Registerhandler)}
        className="w-full max-w-md bg-gray-900 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-4xl">
            👤
          </div>

          <h1 className="text-4xl font-bold text-white mt-4">Create Account</h1>

          <p className="text-gray-400 mt-2">Join us and start shopping today</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">Username</label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Enter your username"
              {...register("username", {
                required: "Username is required",
                pattern: {
                  value: /^[A-Za-z_]+$/,
                  message: "Username should contain only letters and underscore",
                },

                maxLength: {
                  value: 15,
                  message: "Username cannot exceed 15 characters",
                },
              })}
            />

            {errors.username && (
              <p className="text-red-500 text-sm mt-2">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Email</label>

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
            <label className="block text-gray-300 mb-2">Password</label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="password"
              placeholder="Enter your password"
              autoComplete="new-password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },

                pattern: {
                  value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
                  message:
                    "Password must contain a letter, number and special character",
                },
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
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg transition"
        >
          Create Account
        </button>

        <div className="mt-6 text-center">
          <p className="text-gray-400">Already have an account?</p>

          <Link
            to="/login"
            className="inline-block mt-2 text-blue-500 hover:text-blue-400 font-semibold"
          >
            Login →
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
