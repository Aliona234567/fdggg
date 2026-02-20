import { createSlice } from '@reduxjs/toolkit';

// Загрузка из localStorage
const saved = localStorage.getItem('products');

const initialState = {
  products: saved ? JSON.parse(saved) : [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload || [];
      localStorage.setItem('products', JSON.stringify(state.products));
    },
    
    addProduct: (state, action) => {
      if (!action.payload) return;
      state.products.push(action.payload);
      localStorage.setItem('products', JSON.stringify(state.products));
    },
    
    updateProduct: (state, action) => {
      const { payload } = action;
      if (!payload?.id) return;
      
      const index = state.products.findIndex(p => p.id === payload.id);
      if (index !== -1) {
        state.products[index] = payload;
        localStorage.setItem('products', JSON.stringify(state.products));
      }
    },
    
    deleteProduct: (state, action) => {
      if (!action.payload) return;
      state.products = state.products.filter(p => p.id !== action.payload);
      localStorage.setItem('products', JSON.stringify(state.products));
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
    },
    
    resetToApiProducts: (state, action) => {
      if (!action.payload) return;
      state.products = action.payload;
      localStorage.setItem('products', JSON.stringify(state.products));
    },
  },
});

export const { 
  setProducts, addProduct, updateProduct, deleteProduct,
  setLoading, setError, resetToApiProducts 
} = productsSlice.actions;

export default productsSlice.reducer;