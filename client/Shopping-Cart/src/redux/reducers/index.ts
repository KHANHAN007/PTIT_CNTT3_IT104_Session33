import { productReducer } from "./Product.Reducers";
import { thunk } from 'redux-thunk';
import { combineReducers } from "redux";
import { createStore } from "redux";
import { applyMiddleware } from "redux";
import { cartReducer } from "./Cart.Reducers";
export const reducers = combineReducers({
  products: productReducer,
  cart: cartReducer,
});
export type RootState = ReturnType<typeof reducers>;
export const store = createStore(reducers, applyMiddleware(thunk));
