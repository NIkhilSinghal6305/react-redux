import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  asyncDeleteUser,
  asyncLogoutUser,
  asyncUpdateUser,
} from "../../store/actions/userAction";

const UserProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { users } = useSelector((state) => state.userReducer);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (users) {
      reset({
        username: users.username,
        email: users.email,
        password: users.password,
      });
    }
  }, [users, reset]);

  const Updatehandler = (user) => {
    dispatch(asyncUpdateUser(user, users.id));
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit(Updatehandler)}
        className="w-full max-w-lg bg-gray-900 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-blue-600 flex items-center justify-center text-4xl font-bold text-white">
            {users?.username?.charAt(0).toUpperCase()}
          </div>

          <h1 className="text-3xl font-bold text-white mt-4">
            My Profile
          </h1>

          <p className="text-gray-400 mt-2">
            Update your account information
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-gray-300 mb-2 block">
              Username
            </label>

            <input
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Username"
              {...register("username")}
            />
          </div>

          <div>
            <label className="text-gray-300 mb-2 block">
              Email
            </label>

            <input
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              placeholder="Email"
              {...register("email")}
            />
          </div>

          <div>
            <label className="text-gray-300 mb-2 block">
              Password
            </label>

            <input
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              type="password"
              placeholder="Password"
              {...register("password")}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Update Profile
        </button>

        <div className="grid grid-cols-2 gap-4 mt-5">
          <button
            type="button"
            onClick={() => dispatch(asyncLogoutUser(navigate))}
            className="bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Logout
          </button>

          <button
            type="button"
            onClick={() => dispatch(asyncDeleteUser(users.id, navigate))}
            className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Delete Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;