import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/format";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-4"
      />
      <h3 className="text-sm font-medium mb-2">
        {product.title.length > 60
          ? product.title.slice(0, 60) + "..."
          : product.title}
      </h3>
      <p className="text-lg font-semibold mb-3">
        {formatCurrency(product.price)}
      </p>
      <div className="mt-auto flex gap-2">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 text-center py-2 border rounded"
        >
          View
        </Link>
        <button
          onClick={() => onAdd(product)}
          className="flex-1 bg-blue-600 text-white py-2 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
}
