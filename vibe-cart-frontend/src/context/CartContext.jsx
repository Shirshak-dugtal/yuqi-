import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { cartAPI } from '../services/api';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return {
        ...state,
        items: action.payload.items || [],
        total: action.payload.total || '0.00',
        loading: false,
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: '0.00',
    loading: true,
    error: null,
  });

  const fetchCart = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await cartAPI.getCart();
      dispatch({ type: 'SET_CART', payload: data });
    } catch (error) {
      console.error('Error fetching cart:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load cart' });
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, qty = 1) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await cartAPI.addToCart(productId, qty);
      dispatch({ type: 'SET_CART', payload: data });
      return { success: true };
    } catch (error) {
      console.error('Error adding to cart:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add to cart' });
      return { success: false, error: error.message };
    }
  };

  const removeFromCart = async (id) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await cartAPI.removeFromCart(id);
      dispatch({ type: 'SET_CART', payload: data });
      return { success: true };
    } catch (error) {
      console.error('Error removing from cart:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to remove item' });
      return { success: false, error: error.message };
    }
  };

  const updateQty = async (id, newQty) => {
    if (newQty < 1) return;
    
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await cartAPI.updateCartItem(id, newQty);
      dispatch({ type: 'SET_CART', payload: data });
      return { success: true };
    } catch (error) {
      console.error('Error updating quantity:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update quantity' });
      return { success: false, error: error.message };
    }
  };

  const checkout = async (name, email) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const receipt = await cartAPI.checkout(name, email);
      // Clear cart after successful checkout
      dispatch({ type: 'SET_CART', payload: { items: [], total: '0.00' } });
      return { success: true, receipt };
    } catch (error) {
      console.error('Error during checkout:', error);
      const errorMsg = error.response?.data?.error || 'Checkout failed';
      dispatch({ type: 'SET_ERROR', payload: errorMsg });
      return { success: false, error: errorMsg };
    }
  };

  const clearCart = () => {
    dispatch({ type: 'SET_CART', payload: { items: [], total: '0.00' } });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    cart: state.items,
    total: state.total,
    loading: state.loading,
    error: state.error,
    itemCount: state.items.reduce((sum, item) => sum + item.qty, 0),
    addToCart,
    removeFromCart,
    updateQty,
    checkout,
    clearCart,
    clearError,
    refreshCart: fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export default CartContext;
