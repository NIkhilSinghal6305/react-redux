import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { asyncUpdateProduct } from "../../store/actions/productAction";
import { useEffect } from "react";

const UpdateProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector((state) => state.productReducer.products);
  const product = products.find((p) => p.id == id);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (product) {
      reset({
        image: product.image,
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
      });
    }
  }, [product, reset]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-white">Loading...</h1>
      </div>
    );
  }

  const UpdateProducthandler = async (updatedProduct) => {
    await dispatch(asyncUpdateProduct(id, updatedProduct));
    navigate(`/product-details/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit(UpdateProducthandler)}
        className="w-full max-w-2xl bg-gray-900 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-yellow-500 rounded-full flex items-center justify-center text-4xl">
            ✏️
          </div>

          <h1 className="text-4xl font-bold text-white mt-4">
            Update Product
          </h1>

          <p className="text-gray-400 mt-2">
            Edit your product information
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">
              Product Image
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-500"
              type="url"
              placeholder="Enter image URL"
              {...register("image")}
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Product Title
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-500"
              type="text"
              placeholder="Enter title"
              {...register("title")}
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Price
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-500"
              type="number"
              placeholder="Enter price"
              {...register("price")}
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Description
            </label>

            <textarea
              rows={5}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none resize-none focus:ring-2 focus:ring-yellow-500"
              placeholder="Enter description"
              {...register("description")}
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Category
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-yellow-500"
              type="text"
              placeholder="Enter category"
              {...register("category")}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Update Product
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProduct;