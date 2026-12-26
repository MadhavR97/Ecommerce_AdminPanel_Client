import React, { useEffect, useState } from 'react'
import DashboardLayout from './dashboardLayout'
import { useNavigate } from 'react-router-dom'
import emptyBox from '../assets/Images/emptyBox.png'
import LocalMallIcon from '@mui/icons-material/LocalMall';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { toast, ToastContainer } from 'react-toastify'
import { CircularProgress } from '@mui/material'
import api from '../api/axios'

function Cart() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);
    const [userId, setUserId] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user._id) {
            setUserId(user._id);
        }
    }, []);

    useEffect(() => {
        if (userId) {
            fetchCart();
        }
    }, [userId]);

    const fetchCart = async () => {
        try {
            setLoading(true)
            const response = await api.get(`/cart/${userId}`);
            const validItems = (response.data.items || []).filter((item) => item.product);
            setCartItems(validItems);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false)
        }
    };

    const updateQuantity = async (productId, quantity) => {
        try {
            await api.put(`/cart/update`, {
                userId,
                productId,
                quantity,
            });
            fetchCart();
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    }

    const removeCartItem = async (productId) => {
        try {
            const response = await api.delete(`/cart/delete/${productId}`, { data: { userId } });
            toast.success(response.data.message);
            fetchCart();
        } catch (error) {
            console.error('Error removing cart item:', error);
        }
    }

    const subtotal = cartItems.reduce(
        (total, item) => total + (item.product.price * item.quantity),
        0
    );

    return (
        <DashboardLayout>
            {/* Header Bar */}
            <div className='bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex items-center justify-between'>
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Shopping Cart</h1>
                    <p className="text-slate-500 text-sm mt-0.5">
                        {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
                    </p>
                </div>
            </div>

            {loading ? (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-16 flex flex-col items-center justify-center gap-3'>
                    <CircularProgress size={30} sx={{ color: '#5E35B1' }} />
                    <p className='text-slate-500 text-sm font-medium'>Loading cart...</p>
                </div>
            ) : cartItems.length > 0 ? (
                <div className='mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start'>
                    {/* Cart Items */}
                    <div className='lg:col-span-2 space-y-4'>
                        {cartItems.map((item) => (
                            <div
                                key={item.product._id}
                                className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5"
                            >
                                <div className="w-full sm:w-28 h-28 bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center justify-center shrink-0">
                                    <img
                                        src={`${API_URL}/${item.product.image}`}
                                        alt={item.product.productName}
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                <div className="flex-1 flex flex-col justify-between gap-3">
                                    <div className='flex flex-col sm:flex-row sm:items-start justify-between gap-2'>
                                        <div>
                                            <h3 className="text-base font-bold text-slate-900">{item.product.productName}</h3>
                                            <p className="text-xs text-slate-500 mt-0.5">Brand: {item.product.manufactureName}</p>
                                        </div>
                                        <p className="text-lg font-bold text-slate-900">
                                            ₹{(item.product.price * item.quantity).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                                className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-semibold text-slate-700"
                                            >
                                                −
                                            </button>
                                            <span className="w-8 text-center font-semibold text-sm text-slate-800">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer font-semibold text-slate-700"
                                            >
                                                +
                                            </button>
                                            <span className='text-xs text-slate-400 ml-2'>₹{item.product.price.toLocaleString()} each</span>
                                        </div>

                                        <button
                                            onClick={() => removeCartItem(item.product._id)}
                                            className="inline-flex items-center gap-1 text-red-600 hover:bg-red-50 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                                        >
                                            <DeleteOutlineIcon sx={{ fontSize: 16 }} />
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className='bg-white rounded-2xl border border-slate-200 shadow-xs p-6 lg:sticky lg:top-24'>
                        <h2 className="text-lg font-bold text-slate-900 mb-5">Order Summary</h2>

                        <div className="space-y-3 text-sm mb-6">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span className='font-semibold text-slate-900'>₹{subtotal.toLocaleString()}</span>
                            </div>

                            <div className="flex justify-between text-slate-600">
                                <span>Shipping</span>
                                <span className="text-emerald-600 font-semibold">Free</span>
                            </div>

                            <div className="border-t border-slate-100 pt-4 mt-4 flex justify-between items-center">
                                <span className='font-bold text-slate-900'>Total</span>
                                <span className="text-2xl font-bold text-slate-900">₹{subtotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <button className="w-full py-3 px-4 bg-[#5E35B1] hover:bg-[#4C2899] text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                            <LocalMallIcon fontSize='small' />
                            Proceed to Checkout
                        </button>

                        <p className="text-center text-slate-400 text-xs mt-3">Free shipping and returns</p>
                    </div>
                </div>
            ) : (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-14 flex flex-col items-center justify-center gap-4 text-center'>
                    <img src={emptyBox} alt="Empty Box" className='w-24 opacity-90' />
                    <div>
                        <h2 className='font-bold text-slate-900 text-lg'>Your cart is empty</h2>
                        <p className='text-sm text-slate-500 mt-1'>Browse products to add items to your cart.</p>
                    </div>
                    <button
                        className='px-5 py-2.5 rounded-xl cursor-pointer bg-[#5E35B1] text-white text-sm font-semibold hover:bg-[#4C2899] transition-colors'
                        onClick={() => navigate('/list-product')}
                    >
                        Browse Products
                    </button>
                </div>
            )}

            <ToastContainer />
        </DashboardLayout>
    )
}

export default Cart
