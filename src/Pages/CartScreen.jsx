import React from 'react';
import CartItems from '../Components/CartItems';

const CartScreen = ({ cartItems }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
        Your Shopping Cart
      </h1>

      {/* Cart Items Container */}
      <div className="flex flex-col gap-4 ">
        {cartItems && cartItems.length > 0 ? (
          cartItems.map((elem) => (
            <CartItems key={elem.id} item={elem} />
          ))
        ) : (
          /* Empty State */
          <div className="text-center py-12 text-gray-500">
            Your cart is empty.
          </div>
        )}
      </div>
    </div>
  );
};

export default CartScreen;