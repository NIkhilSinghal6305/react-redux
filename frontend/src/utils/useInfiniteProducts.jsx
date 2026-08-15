import axios from "../api/axiosconfig";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { loadlazyproduct } from "../store/reducers/ProductSlice";

const useInfiniteProducts = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.productReducer);
  const [hasMore, setHasMore] = useState(true);

  const pageRef = useRef(1);
  const loadingRef = useRef(false);

  const fetchProducts = async () => {
    if (loadingRef.current || !hasMore) return;
    
    loadingRef.current = true;

    try {
      const { data } = await axios.get(
        `/products?_page=${pageRef.current}&_per_page=6`,
      );    

      dispatch(loadlazyproduct(data.data));

      if (data.next === null) {
        setHasMore(false);
      } else {
        pageRef.current += 1;
      }
    } catch (error) {
      console.log(error);
      setHasMore(false);
    } finally {
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {products, hasMore, fetchProducts}
};

export default useInfiniteProducts;
