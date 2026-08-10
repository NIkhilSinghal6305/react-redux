import { useNavigate } from "react-router-dom";
import axios from "../../api/axiosconfig"
import { loadproducts } from "../reducers/ProductSlice";

export const asyncLoadProducts = () => async (dispatch, getState) => {
    try {
        const {data} = await axios.get("/products")
        dispatch(loadproducts(data))
    } catch (error) {
        console.log(error);
        
    }
}

export const asyncCreateProduct = (product) => async (dispatch) => {
  try {
    const { data } = await axios.post("/products", product);
    dispatch(asyncLoadProducts());
  } catch (error) {
    console.log(error);
  }
};


export const asyncUpdateProduct =
  (id, updatedProduct) => async (dispatch) => {
    try {
      await axios.patch(`/products/${id}`, updatedProduct);
      dispatch(asyncLoadProducts());
    } catch (error) {
      console.log(error);
    }
  };

export const asyncDeleteProduct =
  (id) => async (dispatch) => {
    try {
      await axios.delete(`/products/${id}`);
      dispatch(asyncLoadProducts());
    } catch (error) {
      console.log(error);
    }
  };