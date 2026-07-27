import React from "react";
import {
  Star,
  ShoppingCart,
  Eye,
  BadgeCheck,
} from "lucide-react";

const ProductCard = ({ product,  setCartItems, isInCart }) => {

      const addToCart =() => {

        setCartItems((prev) => [...prev, product] )
        alert("Product Added To Cart!");
      }



  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl mt-6">
      {/* Image */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-52 object-contain transition duration-500 group-hover:scale-110"
        />

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-xs font-medium text-white capitalize">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        {/* Title */}
        <h2 className="line-clamp-2 h-14 text-lg font-bold text-gray-800">
          {product.title}
        </h2>

        {/* Description */}
        <p className="line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="font-semibold">
              {product.rating.rate}
            </span>

            <span className="text-sm text-gray-500">
              ({product.rating.count})
            </span>
          </div>

          <div className="flex items-center gap-1 text-green-600">
            <BadgeCheck size={18} />
            <span className="text-sm font-medium">In Stock</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-gray-400">Price</p>
            <h3 className="text-3xl font-bold text-indigo-600">
              ${product.price}
            </h3>
          </div>
        </div>

        {/* Buttons */}
      
        {
            isInCart ? < button className="w-full bg-gray-600 rounded-4xl flex items-center justify-center gap-5"><span className="text-4xl text-white">-</span> <span className="text-4xl text-white">1</span> <span className="text-4xl text-white">+</span></button> :

              <div className="flex gap-3">

            <button  onClick={addToCart} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700">
            <ShoppingCart size={18} />
            Add to Cart
          </button>

          <button  
          
          className="rounded-xl border-2 border-indigo-600 p-3 text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
            <Eye size={20} />
          </button>
        


        </div>

        }


      </div>
    </div>
  );
};

export default ProductCard;