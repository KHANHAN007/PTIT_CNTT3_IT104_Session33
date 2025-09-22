import type { CartItem } from "../types/Types";
import {
  ADD_TO_CART,
  CLEAR_CART,
  FETCH_CART_FAILURE,
  FETCH_CART_REQUEST,
  FETCH_CART_SUCCESS,
  REMOVE_FROM_CART,
  UPDATE_CART_ITEM,
} from "../constants/const";
interface CartState {
  cartItems: CartItem[];
  loading: boolean;
  error: string | null;
  totalAmount: number;
  totalItems: number;
}

const initialState: CartState = {
  cartItems: [],
  loading: false,
  error: null,
  totalAmount: 0,
  totalItems: 0,
};

const calculateTotals = (cartItems: CartItem[]) => {
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  return { totalAmount, totalItems };
};

export const cartReducer = (state: CartState = initialState, action: any) => {
  switch (action.type) {
    case FETCH_CART_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_CART_SUCCESS:
      const { totalAmount, totalItems } = calculateTotals(action.payload);
      return {
        ...state,
        loading: false,
        cartItems: action.payload,
        totalAmount,
        totalItems,
        error: null,
      };
    case FETCH_CART_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case ADD_TO_CART:
      const existingItemIndex = state.cartItems.findIndex(
        (item) => item.product.id === action.payload.product.id
      );
      let updateCartItems;
      if (existingItemIndex >= 0) {
        updateCartItems = state.cartItems.map((item, index) => {
          return index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item;
        });
      } else {
        updateCartItems = [...state.cartItems, action.payload];
      }
      const newTotals = calculateTotals(updateCartItems);
      return {
        ...state,
        cartItems: updateCartItems,
        totalAmount: newTotals.totalAmount,
        totalItems: newTotals.totalItems,
      };
    case UPDATE_CART_ITEM:
      console.log("UPDATE_CART_ITEM reducer:", action.payload);
      const updatedItems = state.cartItems.map((item) =>
        item.product.id === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      const updatedTotals = calculateTotals(updatedItems);
      return {
        ...state,
        cartItems: updatedItems,
        totalAmount: updatedTotals.totalAmount,
        totalItems: updatedTotals.totalItems,
      };
    case REMOVE_FROM_CART:
      const filteredItems = state.cartItems.filter(
        (item) => item.product.id !== action.payload
      );
      const removeTotals = calculateTotals(filteredItems);
      return {
        ...state,
        cartItems: filteredItems,
        totalAmount: removeTotals.totalAmount,
        totalItems: removeTotals.totalItems,
      };

    case CLEAR_CART:
      return {
        ...state,
        cartItems: [],
        totalAmount: 0,
        totalItems: 0,
      };
    default:
      return state;
  }
};
