import { useEffect, useState, useContext } from "react";
import client from "../api/client";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { CartContext } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  // Filters state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");

  // Fake attributes for size & color
  const randomSize = () => ["S", "M", "L", "XL"][Math.floor(Math.random() * 4)];
  const randomColor = () =>
    ["Black", "White", "Blue", "Red"][Math.floor(Math.random() * 4)];

  useEffect(() => {
    let mounted = true;
    client
      .get("/products")
      .then((res) => {
        if (mounted) {
          const extended = res.data.map((p) => ({
            ...p,
            size: randomSize(),
            color: randomColor(),
            categoryCustom: ["Bags", "Jeans", "Shirts", "T-shirts"][
              Math.floor(Math.random() * 4)
            ],
          }));
          setProducts(extended);
          setDisplayProducts(extended);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => (mounted = false);
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...products];

    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category) {
      filtered = filtered.filter((p) => p.categoryCustom === category);
    }
    if (size) {
      filtered = filtered.filter((p) => p.size === size);
    }
    if (color) {
      filtered = filtered.filter((p) => p.color === color);
    }
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    setDisplayProducts(filtered);
  }, [search, category, size, color, priceRange, products]);

  // Clear all filters function
  const clearAllFilters = () => {
    setSearch("");
    setCategory("");
    setSize("");
    setColor("");
    setPriceRange([0, 1000]);
  };

  if (loading) return <Loader />;

  return (
    <div className="flex gap-6">
      {/* Sidebar Filters */}
      <aside className="w-64 bg-white p-4 rounded shadow h-fit">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            onClick={clearAllFilters}
            className="text-xs text-red-600 hover:underline"
          >
            Clear All
          </button>
        </div>

        {/* Category */}
        <div className="mb-4">
          <h3 className="font-medium mb-2">Category</h3>
          {["Bags", "Jeans", "Shirts", "T-shirts"].map((c) => (
            <label key={c} className="block text-sm">
              <input
                type="radio"
                name="category"
                checked={category === c}
                onChange={() => setCategory(c)}
              />{" "}
              {c}
            </label>
          ))}
        </div>

        {/* Price */}
        <div className="mb-4">
          <h3 className="font-medium mb-2">Price</h3>
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-full"
          />
          <p className="text-sm mt-1">
            Up to: <b>${priceRange[1]}</b>
          </p>
        </div>

        {/* Size */}
        <div className="mb-4">
          <h3 className="font-medium mb-2">Size</h3>
          {["S", "M", "L", "XL"].map((s) => (
            <label key={s} className="block text-sm">
              <input
                type="radio"
                name="size"
                checked={size === s}
                onChange={() => setSize(s)}
              />{" "}
              {s}
            </label>
          ))}
        </div>

        {/* Color */}
        <div className="mb-4">
          <h3 className="font-medium mb-2">Color</h3>
          {["Black", "White", "Blue", "Red"].map((c) => (
            <label key={c} className="block text-sm">
              <input
                type="radio"
                name="color"
                checked={color === c}
                onChange={() => setColor(c)}
              />{" "}
              {c}
            </label>
          ))}
        </div>
      </aside>

      {/* Main Product Section */}
      <section className="flex-1">
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {displayProducts.length ? (
            displayProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={(prod) => addToCart(prod, 1)}
              />
            ))
          ) : (
            <p>No products found</p>
          )}
        </div>
      </section>
    </div>
  );
}
