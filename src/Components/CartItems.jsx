import React from "react";
import {
  Plus,
  Minus,
  Trash2,
  Star,
} from "lucide-react";

const CartItem = ({ item }) => {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-lg md:flex-row">
      {/* Product Image */}
      <div className="flex h-40 w-full items-center justify-center rounded-xl bg-gray-100 md:w-44">
        <img
          src={item.image}
          alt={item.title}
          className="h-32 object-contain transition duration-300 hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-600 capitalize">
            {item.category}
          </span>

          <h2 className="mt-3 text-xl font-bold text-gray-800 line-clamp-2">
            {item.title}
          </h2>

          <p className="mt-2 text-sm text-gray-500 line-clamp-2">
            {item.description}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <Star
              size={16}
              className="fill-yellow-400 text-yellow-400"
            />
            <span className="font-semibold">
              {item.rating.rate}
            </span>
            <span className="text-sm text-gray-500">
              ({item.rating.count} Reviews)
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {/* Quantity */}
          <div className="flex items-center rounded-xl border">
            <button className="p-3 hover:bg-gray-100">
              <Minus size={18} />
            </button>

            <span className="px-5 font-semibold">
              {item.quantity || 1}
            </span>

            <button className="p-3 hover:bg-gray-100">
              <Plus size={18} />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-sm text-gray-500">Price</p>
            <h3 className="text-2xl font-bold text-indigo-600">
              ${(
                item.price * (item.quantity || 1)
              ).toFixed(2)}
            </h3>
          </div>

          {/* Remove */}
          <button className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-medium text-white transition hover:bg-red-600">
            <Trash2 size={18} />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;