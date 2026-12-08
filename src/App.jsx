
import { useEffect, useMemo, useState } from "react";
import apiClient from "./api/client";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Get unique product categories
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map((product) => product.category)),
    ];

    return ["All", ...uniqueCategories];
  }, [products]);

  // Search and filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        (product.brand || "").toLowerCase().includes(searchTerm);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#faf9fc] text-[#252525]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={closeMenu}
            className="text-2xl font-black tracking-tight"
          >
            <span className="text-[#7655d9]">H</span>AHA
            <span className="text-[#7655d9]">.</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-9 md:flex">
            <a
              href="#home"
              className="text-sm font-semibold text-[#7655d9]"
            >
              Home
            </a>
            <a
              href="#products"
              className="text-sm font-medium text-gray-600 transition hover:text-[#7655d9]"
            >
              Shop
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-gray-600 transition hover:text-[#7655d9]"
            >
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#products"
              className="hidden rounded-full bg-[#252525] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#7655d9] sm:inline-flex"
            >
              Explore collection
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-xl transition hover:bg-[#f2edff] md:hidden"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="border-t border-gray-100 bg-white px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              <a
                href="#home"
                onClick={closeMenu}
                className="text-sm font-semibold text-[#7655d9]"
              >
                Home
              </a>
              <a
                href="#products"
                onClick={closeMenu}
                className="text-sm font-medium text-gray-600"
              >
                Shop
              </a>
              <a
                href="#about"
                onClick={closeMenu}
                className="text-sm font-medium text-gray-600"
              >
                About
              </a>
              <a
                href="#products"
                onClick={closeMenu}
                className="mt-1 rounded-full bg-[#7655d9] px-5 py-3 text-center text-sm font-bold text-white"
              >
                Explore collection
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-[#eeeafd]">
            <div className="grid items-center gap-10 px-6 py-12 sm:px-10 md:grid-cols-2 md:px-12 md:py-16 lg:px-16">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7655d9] sm:text-xs">
                  <span className="h-2 w-2 rounded-full bg-[#7655d9]" />
                  Discover something new
                </span>

                <h1 className="mt-6 max-w-xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                  Find products
                  <br />
                  you'll <span className="text-[#7655d9]">love.</span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-7 text-gray-600 sm:text-base">
                  Discover everyday essentials, explore exciting finds,
                  and enjoy a simple way to shop for the things you love.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#products"
                    className="inline-flex items-center justify-center rounded-full bg-[#7655d9] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-[#6242c2]"
                  >
                    Browse products <span className="ml-2">→</span>
                  </a>

                  <span className="text-xs font-medium text-gray-500">
                    Simple. Convenient. HAHA.
                  </span>
                </div>
              </div>

              {/* Decorative hero artwork */}
              <div className="relative flex min-h-64 items-center justify-center sm:min-h-80">
                <div className="absolute h-56 w-56 rounded-full bg-white/50 sm:h-72 sm:w-72" />
                <div className="absolute h-44 w-44 rounded-full border border-white sm:h-60 sm:w-60" />

                <div className="relative flex h-48 w-48 rotate-[-8deg] flex-col items-center justify-center rounded-[2rem] bg-white shadow-2xl shadow-purple-200/70 sm:h-60 sm:w-60">
                  <span className="text-7xl font-black text-[#7655d9] sm:text-8xl">
                    H
                  </span>
                  <p className="mt-2 text-[10px] font-black tracking-[0.3em] text-gray-500 sm:text-xs">
                    HAHA COLLECTION
                  </p>
                </div>

                <div className="absolute right-2 top-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7655d9] text-3xl text-white shadow-lg sm:right-8 sm:top-8 sm:h-16 sm:w-16">
                  ✦
                </div>

                <div className="absolute bottom-3 left-1 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl text-[#7655d9] shadow-lg sm:bottom-8 sm:left-8 sm:h-14 sm:w-14">
                  ✧
                </div>
              </div>
            </div>

            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/20 blur-2xl" />
          </div>
        </section>

        {/* Product catalogue */}
        <section
          id="products"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:px-8"
        >
          {/* Section heading and search */}
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7655d9]">
                The HAHA selection
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Explore products
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Find something special for your everyday needs.
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-400">
                ⌕
              </span>

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, brand or category..."
                aria-label="Search products"
                className="w-full rounded-full border border-gray-200 bg-white py-3.5 pl-12 pr-5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#7655d9] focus:ring-4 focus:ring-purple-100"
              />
            </div>
          </div>

          {/* Category filters */}
          {!loading && !error && (
            <div className="mb-8">
              <div className="flex gap-2 overflow-x-auto pb-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold capitalize transition sm:text-sm ${
                      selectedCategory === category
                        ? "bg-[#252525] text-white shadow-md"
                        : "border border-gray-200 bg-white text-gray-600 hover:border-[#7655d9] hover:text-[#7655d9]"
                    }`}
                  >
                    {category.replaceAll("-", " ")}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              aria-label="Loading products"
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse overflow-hidden rounded-3xl border border-gray-100 bg-white p-4"
                >
                  <div className="h-52 rounded-2xl bg-gray-200" />
                  <div className="mt-5 h-4 w-3/4 rounded bg-gray-200" />
                  <div className="mt-3 h-3 w-1/2 rounded bg-gray-200" />
                  <div className="mt-6 h-5 w-1/3 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div
              role="alert"
              className="rounded-3xl border border-red-200 bg-red-50 px-5 py-14 text-center sm:px-10"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-600">
                !
              </div>

              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Something went wrong
              </h3>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-red-700">
                {error}
              </p>

              <button
                type="button"
                onClick={fetchProducts}
                className="mt-6 rounded-full bg-[#252525] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#7655d9] focus:outline-none focus:ring-2 focus:ring-[#7655d9] focus:ring-offset-2"
              >
                Try again
              </button>
            </div>
          )}

          {/* Product results */}
          {!loading && !error && filteredProducts.length > 0 && (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-gray-500">
                  Showing{" "}
                  <span className="font-bold text-gray-900">
                    {filteredProducts.length}
                  </span>{" "}
                  products
                </p>

                {(search || selectedCategory !== "All") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setSelectedCategory("All");
                    }}
                    className="text-xs font-bold text-[#7655d9] transition hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100/60"
                  >
                    {/* Product image */}
                    <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#f5f3fa] p-6 sm:h-60">
                      <span className="absolute left-4 top-4 z-10 max-w-[65%] truncate rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-600">
                        {product.category.replaceAll("-", " ")}
                      </span>

                      {product.discountPercentage > 0 && (
                        <span className="absolute right-4 top-4 z-10 rounded-full bg-[#7655d9] px-3 py-1.5 text-[10px] font-bold text-white">
                          -{Math.round(product.discountPercentage)}%
                        </span>
                      )}

                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Product details */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-xs font-medium text-gray-400">
                          {product.brand || "HAHA selection"}
                        </span>

                        <span className="shrink-0 text-xs font-bold text-amber-500">
                          ★ {product.rating}
                        </span>
                      </div>

                      <h3 className="mt-3 line-clamp-1 font-bold text-gray-900">
                        {product.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
                        {product.description}
                      </p>

                      <div className="mt-auto flex items-end justify-between gap-3 border-t border-gray-100 pt-5">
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

          {/* Empty search results */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="rounded-3xl border border-gray-100 bg-white px-5 py-16 text-center">
              <div className="text-4xl text-[#7655d9]">⌕</div>

              <h3 className="mt-4 text-xl font-bold text-gray-900">
                No products found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                We couldn't find products matching your search.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                className="mt-6 rounded-full bg-[#eeeafd] px-6 py-3 text-sm font-bold text-[#7655d9] transition hover:bg-[#e1dafa]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer
        id="about"
        className="scroll-mt-20 bg-[#252525] px-4 py-12 text-white sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="#home" className="text-3xl font-black tracking-tight">
              <span className="text-[#a58df5]">H</span>AHA.
            </a>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-400">
              A simple and enjoyable way to discover products for
              everyday life.
            </p>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-sm font-semibold">Explore. Discover. Enjoy.</p>
            <p className="mt-2 text-xs text-gray-400">
              Powered by DummyJSON API
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Built with React and Axios
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-5">
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} HAHA. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
