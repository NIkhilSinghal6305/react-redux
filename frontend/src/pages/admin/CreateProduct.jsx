import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncCreateProduct } from "../../store/actions/productAction";

const CreateProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const CreateProducthandler = async (product) => {
    product.id = nanoid();

    await dispatch(asyncCreateProduct(product));

    reset();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit(CreateProducthandler)}
        className="w-full max-w-2xl bg-gray-900 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-4xl">
            📦
          </div>

          <h1 className="text-4xl font-bold text-white mt-4">
            Create Product
          </h1>

          <p className="text-gray-400 mt-2">
            Add a new product to your store
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-gray-300 mb-2">
              Product Image
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="url"
              placeholder="Enter image URL"
              {...register("image", {
                required: "Image URL is required",
              })}
            />

            {errors.image && (
              <p className="text-red-500 text-sm mt-2">
                {errors.image.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Product Title
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Enter product title"
              {...register("title", {
                required: "Title is required",
              })}
            />

            {errors.title && (
              <p className="text-red-500 text-sm mt-2">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Price
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="number"
              placeholder="Enter price"
              {...register("price", {
                required: "Price is required",
              })}
            />

            {errors.price && (
              <p className="text-red-500 text-sm mt-2">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Description
            </label>

            <textarea
              rows={5}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none resize-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter product description"
              {...register("description", {
                required: "Description is required",
              })}
            ></textarea>

            {errors.description && (
              <p className="text-red-500 text-sm mt-2">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Category
            </label>

            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Enter category"
              {...register("category", {
                required: "Category is required",
              })}
            />

            {errors.category && (
              <p className="text-red-500 text-sm mt-2">
                {errors.category.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg font-semibold transition"
        >
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;