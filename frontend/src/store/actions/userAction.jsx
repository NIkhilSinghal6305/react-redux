  import axios from "../../api/axiosconfig";
  import { loadUser } from "../reducers/UserSlice";

  export const asyncCurrentUser = () => async (dispatch) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (user) {
        dispatch(loadUser(user));
      }
    } catch (error) {
      console.log(error);
    }
  };

  export const asyncLogoutUser = (navigate) => async (dispatch) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      localStorage.removeItem("user");
      dispatch(loadUser(null));
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  export const asyncLoginUser = (user, navigate) => async (dispatch) => {
    try {
      const { data } = await axios.get(
        `/users?email=${user.email}&password=${user.password}`,
      );
      
      if (data.length > 0) {
        localStorage.setItem("user", JSON.stringify(data[0]));
        dispatch(loadUser(data[0]));
        navigate("/");
      }
    } catch (error) { 
      console.log(error);
    }
  };

  export const asyncUserRegister = (user,navigate) => async (dispatch) => {
    try {
      await axios.post("/users", user);
      navigate("/login")
    } catch (error) {
      console.log(error);
    }
  };

  export const asyncUpdateUser = (user, id) => async (dispatch) => {
    try {
      const { data } = await axios.patch("/users/" + id, user);
      localStorage.setItem("user", JSON.stringify(data));
      dispatch(loadUser(data));
    } catch (error) {
      console.log(error);
    }
  };

  export const asyncDeleteUser = (id, navigate) => async (dispatch) => {
    try {
      await axios.delete(`/users/${id}`);

      localStorage.removeItem("user");
      dispatch(loadUser(null));

      navigate("/register");
    } catch (error) {
      console.log(error);
    }
  };
