import axios from "axios";
import {
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_CART_REQUEST,
  FETCH_CART_SUCCESS,
  FETCH_CART_FAILURE,
} from "../constants/const";
import type { Product } from "../types/Types";

export const fetchProducts = () => {
  return async (dispatch: any) => {
    dispatch({ type: FETCH_PRODUCTS_REQUEST });
    try {
      const response = await axios.get("http://localhost:8080/products");
      const data = await response.data;
      dispatch({ type: FETCH_PRODUCTS_SUCCESS, payload: data });
    } catch (error: any) {
      dispatch({ type: FETCH_PRODUCTS_FAILURE, payload: error.message });
    }
  };
};
export const fetchCart = () => {
  return async (dispatch: any) => {
    dispatch({ type: FETCH_CART_REQUEST });
    try {
      const response = await axios.get("http://localhost:8080/cart");
      dispatch({ type: FETCH_CART_SUCCESS, payload: response.data });
    } catch (error: any) {
      dispatch({ type: FETCH_CART_FAILURE, payload: error.message });
    }
  };
};

export const addToCart = (product: Product, quantity: number = 1) => {
  return async (dispatch: any) => {
    try {
      const cartResponse = await axios.get("http://localhost:8080/cart");
      const existingItem = cartResponse.data.find(
        (item: any) => item.product.id === product.id
      );
      const updatedProduct = {
        ...product,
        quantity: product.quantity - quantity,
      };
      await axios.put(
        `http://localhost:8080/products/${product.id}`,
        updatedProduct
      );

      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        await axios.put(`http://localhost:8080/cart/${existingItem.id}`, {
          ...existingItem,
          quantity: newQuantity,
        });
      } else {
        await axios.post("http://localhost:8080/cart", {
          product,
          quantity,
        });
      }
      dispatch(fetchCart());
      dispatch(fetchProducts());
    } catch (error: any) {
      console.error("Error adding to cart:", error);
    }
  };
};

export const updateCartItem = (productId: number, quantity: number) => {
  return async (dispatch: any) => {
    try {
      const cartResponse = await axios.get("http://localhost:8080/cart");
      const cartItem = cartResponse.data.find(
        (item: any) => item.product.id === productId
      );

      if (cartItem) {
        const quantityDifference = quantity - cartItem.quantity;
        const productResponse = await axios.get(
          `http://localhost:8080/products/${productId}`
        );
        const product = productResponse.data;
        const updatedProduct = {
          ...product,
          quantity: product.quantity - quantityDifference,
        };
        await axios.put(
          `http://localhost:8080/products/${productId}`,
          updatedProduct
        );
        await axios.put(`http://localhost:8080/cart/${cartItem.id}`, {
          ...cartItem,
          quantity,
        });
        dispatch(fetchCart());
        dispatch(fetchProducts());
      }
    } catch (error: any) {
      console.error("Error updating cart item:", error);
    }
  };
};

export const removeFromCart = (productId: number) => {
  return async (dispatch: any) => {
    try {
      const cartResponse = await axios.get("http://localhost:8080/cart");
      const cartItem = cartResponse.data.find(
        (item: any) => item.product.id === productId
      );
      if (cartItem) {
        const productResponse = await axios.get(
          `http://localhost:8080/products/${productId}`
        );
        const product = productResponse.data;
        const updatedProduct = {
          ...product,
          quantity: product.quantity + cartItem.quantity,
        };
        await axios.put(
          `http://localhost:8080/products/${productId}`,
          updatedProduct
        );
        await axios.delete(`http://localhost:8080/cart/${cartItem.id}`);
        dispatch(fetchCart());
        dispatch(fetchProducts());
      }
    } catch (error: any) {
      console.error("Error removing from cart:", error);
    }
  };
};
