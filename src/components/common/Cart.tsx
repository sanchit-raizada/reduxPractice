import { getCartTotal, removeItem, updateQuantity } from "@/redux/cartSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { RootState } from "@/redux/store";
import { useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import { faMinus, faPlus, faTimes } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

const Cart = ({closeBtn}:{closeBtn:React.Dispatch<React.SetStateAction<boolean>>}) => {
  const dispatch = useDispatch();
  const { data: cartProducts, totalAmount } = useSelector(
    (state: RootState) => state.cart
  );

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cartProducts, dispatch]);

  const handleRemoveItem = (id: number) => {
    dispatch(removeItem({ id }));
  };

  const increaseQty = (id: number, qty: number) => {
    dispatch(updateQuantity({ id, quantity: qty + 1 }));
  };

  const decreaseQty = (id: number, qty: number) => {
    dispatch(updateQuantity({ id, quantity: Math.max(qty - 1, 1) }));
  };

  return (
    <AnimatePresence>
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed top-18 right-0 w-full sm:w-[400px] h-screen bg-white shadow-2xl flex flex-col z-50"
        >
          {/* Header */}
          <div className="p-4 border-b flex justify-between items-center bg-gray-50">
            <div className="text-xl font-semibold">🛒 Shopping Cart</div>
            <button
              className="text-gray-600 hover:text-black"
              onClick={()=>closeBtn(false)}
            >
              <FontAwesomeIcon icon={faTimes} size="lg" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {totalAmount > 0 && (
              <div className="text-xl text-center font-semibold bg-gray-100 py-3 rounded-lg">
                Total: <span className="text-amber-500 font-bold">₹{totalAmount.toFixed(2)}</span>
              </div>
            )}

            {cartProducts.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-xl font-semibold text-gray-600">Your Cart is Empty</p>
              </div>
            ) : (
              cartProducts.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-4 border-b pb-4"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-24 h-24 object-contain rounded-md"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-semibold text-lg">{item.name}</div>
                      <div className="text-sm text-gray-500">₹{item.price}</div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-800 hover:text-white transition-colors"
                        onClick={() => decreaseQty(item.id, item.quantity)}
                      >
                        <FontAwesomeIcon icon={faMinus} size="sm" />
                      </button>
                      <span className="text-lg font-medium">{item.quantity}</span>
                      <button
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-800 hover:text-white transition-colors"
                        onClick={() => increaseQty(item.id, item.quantity)}
                      >
                        <FontAwesomeIcon icon={faPlus} size="sm" />
                      </button>
                    </div>

                    {/* Total Price and Remove Button */}
                    <div className="flex justify-between items-center">
                      <div className="text-amber-500 font-bold">₹{item.totalPrice.toFixed(2)}</div>
                      <button
                        className="text-sm text-red-500 hover:text-red-600 hover:underline transition-colors"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
          {cartProducts.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
              <button className="w-full py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors font-semibold">
                Proceed to Checkout
              </button>
            </div>
          )}
        </motion.div>
      
    </AnimatePresence>
  );
};

export default Cart;