
import { Link } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import useInfiniteProducts from "../utils/useInfiniteProducts";

const Products = () => {
 

  const {products, hasMore, fetchProducts} = useInfiniteProducts();

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12 sm:px-6 lg:px-8">
      <InfiniteScroll
        dataLength={products.length}
        next={fetchProducts}
        hasMore={hasMore}
        loader={
          <div className="flex justify-center py-12">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
          </div>
        }
        endMessage={
          <div className="flex justify-center py-12">
            <p className="rounded-full border border-slate-800 bg-slate-900 px-6 py-3 text-sm text-slate-400">
              ✨ You've reached the end
            </p>
          </div>
        }
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Our Collection
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Featured{" "}
              <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Products
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Discover our latest collection of premium products,
              carefully selected for you.
            </p>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-linear-to-r from-blue-500 to-cyan-400" />
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="relative h-72 overflow-hidden bg-white">
                  <div className="absolute left-4 top-4 z-10">
                    <span className="rounded-full bg-slate-950/90 px-3 py-1.5 text-xs font-semibold capitalize text-white shadow-lg backdrop-blur">
                      {product.category}
                    </span>
                  </div>

                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="line-clamp-2 min-h-14 text-lg font-bold leading-7 text-white transition-colors group-hover:text-blue-400">
                    {product.title}
                  </h2>

                  {product.rating && (
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center gap-1 rounded-md bg-yellow-500/10 px-2 py-1">
                        <span className="text-sm">★</span>
                        <span className="text-sm font-semibold text-yellow-400">
                          {product.rating.rate}
                        </span>
                      </div>

                      <span className="text-xs text-slate-500">
                        {product.rating.count} reviews
                      </span>
                    </div>
                  )}

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-400">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-slate-500">
                          Price
                        </p>

                        <p className="mt-1 text-3xl font-extrabold text-emerald-400">
                          ₹{product.price}
                        </p>
                      </div>

                      <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                        In Stock
                      </div>
                    </div>

                    <Link
                      to={`/product-details/${product.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/30 active:scale-[0.98]"
                    >
                      View Details
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default Products;