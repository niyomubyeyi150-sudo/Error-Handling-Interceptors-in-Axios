
import { useEffect, useMemo, useState } from "react";
import apiClient from "./api/client";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch products from DummyJSON
  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");

      const response = await apiClient.get("/products?limit=30");
      setProducts(response.data.products);
    } catch (error) {
      setError(
        error.userMessage ||
          error.message ||
          "We could not load the products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // Get unique categories from the API response
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map((product) => product.category)),
    ];

    return ["All", ...uniqueCategories];
  }, [products]);

  // Search and filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#f8f8f6] text-[#252525]">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="#" className="text-2xl font-black tracking-tight">
            <span className="text-[#7655d9]">H</span>AHA.
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#" className="text-[#7655d9]">Home</a>
            <a href="#products" className="transition hover:text-[#7655d9]">
              Shop
            </a>
            <a href="#about" className="transition hover:text-[#7655d9]">
              About
            </a>
          </div>

          <a
            href="#products"
            className="rounded-full bg-[#252525] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7655d9]"
          >
            Explore products
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#eeeafd] p-8 md:grid-cols-2 md:p-12 lg:p-16">
          <div>
            <span className="inline-block rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#7655d9]">
              Discover something new
            </span>

            <h1 className="mt-6 max-w-lg text-4xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Find products you'll love.
            </h1>

            <p className="mt-5 max-w-md leading-7 text-gray-600">
              Explore our collection of carefully selected products.
              Discover great finds, compare prices and find your next
              favourite item.
            </p>

            <a
              href="#products"
              className="mt-8 inline-flex rounded-full bg-[#7655d9] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-[#6242c2]"
            >
              Browse collection
            </a>
          </div>

          <div className="flex justify-center">
            <div className="flex h-64 w-64 items-center justify-center rounded-full bg-white shadow-xl md:h-80 md:w-80">
              <div className="text-center">
                <span className="text-7xl">✦</span>
                <p className="mt-3 text-sm font-bold tracking-[0.3em] text-[#7655d9]">
                  HAHA COLLECTION
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product catalogue */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#7655d9]">
              Our collection
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
              Explore products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover products for your everyday needs.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:max-w-sm">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              ⌕
            </span>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border border-gray-200 bg-white py-3.5 pl-11 pr-5 text-sm outline-none transition focus:border-[#7655d9] focus:ring-2 focus:ring-purple-100"
            />
          </div>
        </div>

        {/* Categories */}
        {!loading && !error && (
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold capitalize transition ${
                  selectedCategory === category
                    ? "bg-[#252525] text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#7655d9] hover:text-[#7655d9]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl bg-white p-4"
              >
                <div className="h-52 rounded-xl bg-gray-200" />
                <div className="mt-5 h-4 w-3/4 rounded bg-gray-200" />
                <div className="mt-3 h-3 w-1/2 rounded bg-gray-200" />
                <div className="mt-5 h-5 w-1/3 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <div className="text-4xl">!</div>
            <h3 className="mt-3 text-xl font-bold text-gray-900">
              Something went wrong
            </h3>
            <p className="mt-2 text-sm text-red-700">{error}</p>

            <button
              onClick={fetchProducts}
              className="mt-6 rounded-full bg-[#252525] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#7655d9]"
            >
              Try again
            </button>
          </div>
        )}

        {/* Product cards */}
        {!loading && !error && filteredProducts.length > 0 && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-bold text-gray-900">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative flex h-60 items-center justify-center bg-[#f4f3f7] p-5">
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-600">
                      {product.category.replaceAll("-", " ")}
                    </span>

                    {product.discountPercentage > 0 && (
                      <span className="absolute right-4 top-4 rounded-full bg-[#7655d9] px-3 py-1.5 text-xs font-bold text-white">
                        -{Math.round(product.discountPercentage)}%
                      </span>
                    )}

                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-gray-400">
                        {product.brand || "HAHA selection"}
                      </span>

                      <span className="text-xs font-semibold text-amber-500">
                        ★ {product.rating}
                      </span>
                    </div>

                    <h3 className="mt-3 line-clamp-1 font-bold text-gray-900">
                      {product.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
                      {product.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xl font-black text-[#252525]">
                          ${product.price.toFixed(2)}
                        </p>
                        <p className="mt-1 text-[10px] text-gray-400">
                          {product.stock} in stock
                        </p>
                      </div>

                      <span className="rounded-full bg-[#eeeafd] px-4 py-2 text-xs font-bold text-[#7655d9]">
                        View item
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* No search results */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-2xl bg-white px-6 py-16 text-center">
            <p className="text-4xl">⌕</p>
            <h3 className="mt-4 text-xl font-bold">No products found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try another search term or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-5 font-bold text-[#7655d9] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer id="about" className="bg-[#252525] px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-black">HAHA.</h2>
            <p className="mt-2 text-sm text-gray-400">
              A simple and enjoyable way to discover products.
            </p>
          </div>

          <p className="text-xs text-gray-400">
            Powered by DummyJSON API · Built with React and Axios
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
