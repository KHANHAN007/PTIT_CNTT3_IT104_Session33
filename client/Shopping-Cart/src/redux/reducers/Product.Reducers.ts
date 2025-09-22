import type { Product } from '../types/Types'
import {FETCH_PRODUCTS_FAILURE, FETCH_PRODUCTS_REQUEST, FETCH_PRODUCTS_SUCCESS} from '../constants/const';
interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null
};

export const productReducer = (state = initialState, action: any) => { 
    switch (action.type) { 
        case FETCH_PRODUCTS_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case FETCH_PRODUCTS_SUCCESS: {
            return {
                ...state,
                loading: false,
                products: action.payload,
                error: null
            };
        }
        case FETCH_PRODUCTS_FAILURE: {
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        }
        default:
            return state;
    }
}