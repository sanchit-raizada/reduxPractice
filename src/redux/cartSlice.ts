import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

export type DataProps = {
  id: number;
  img: string;
  name: string;
  price: number;
  quantity: number;
  totalPrice: number;
};

type InitialStateProps = {
  data: Array<DataProps>;
  totalAmount: number;
  totalItems: number;
};

//for saving the data inside localStorage
const storeInLocalStorage = (data: Array<DataProps>) => {
  localStorage.setItem("cart", JSON.stringify(data));
};

const initialState: InitialStateProps = {
  data: [],
  totalAmount: 0,
  totalItems: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //addToCart

    addToCart(state, action: PayloadAction<DataProps>) {
      const existingProduct = state.data.find(
        (product) => product.id === action.payload.id
      );
      if (!existingProduct) {
        state.data.push(action.payload);
      } else {
        const updatedList = state.data.map((productList) => {
          if (productList.id === action.payload.id) {
            const newQty = productList.quantity + action.payload.quantity;
            const updatedTotalPrice = productList.price * newQty;
            return {
              ...productList,
              quantity: newQty,
              totalPrice: updatedTotalPrice,
            };
          } else {
            return productList;
          }
        });
        state.data = updatedList;
      }
      storeInLocalStorage(state.data);
    },



    //updateQunatity
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const productToUpdate = state.data.find((product) => product.id === id);

      if (productToUpdate) {
        const validQuantity = quantity || 1;
        productToUpdate.quantity = validQuantity;
        productToUpdate.totalPrice = productToUpdate.price * validQuantity;
      }
    },

    //filter remote payload
    removeItem(state, action) {
      const tempCart = state.data.filter(
        (product) => product.id !== action.payload.id
      );

      state.data = tempCart;
      storeInLocalStorage(state.data);
    },

    //getCartTotal
    getCartTotal(state) {
      state.totalAmount = state.data.reduce((cartTotal, cartItem) => {
        return (cartTotal += cartItem.totalPrice);
      }, 0);
      state.totalItems = state.data.reduce((total, item) => {
        return total + item.quantity;
      }, 0);
      storeInLocalStorage(state.data);
    },
  },
});

export const { addToCart, updateQuantity, removeItem, getCartTotal } =
  cartSlice.actions;
export default cartSlice.reducer;
