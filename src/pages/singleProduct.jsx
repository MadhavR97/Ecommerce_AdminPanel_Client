import React, { useEffect, useState } from 'react'
import DashboardLayout from './dashboardLayout'
import { useNavigate, useParams } from 'react-router-dom'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { CircularProgress } from '@mui/material'
import { toast, ToastContainer } from 'react-toastify'
import api from '../api/axios'

function SingleProduct() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()
    const { id } = useParams()

    const [product, setProduct] = useState({})
    const [userId, setUserId] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser?._id) {
            setUserId(storedUser._id)
        }
    }, []);

    useEffect(() => {
        fetchProduct();
    }, [id])

    const fetchProduct = async () => {
        try {
            setLoading(true)
            const response = await api.get(`/products/${id}`)
            setProduct(response.data.product || {})
        } catch (error) {
            console.error('Error fetching product:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleAddToCart = async () => {
        try {
            const response = await api.post(`/cart`, {
                userId,
                productId: product._id,
                quantity: 1,
            });
            toast.success(response.data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add to cart');
        }
    };

    const getCategoryLabel = (category) => {
        if (category === 'electronics') return 'Electronics'
        if (category === 'home') return 'Home & Kitchen'
        if (category === 'fashion') return 'Fashion'
        if (category === 'books') return 'Books & Stationery'
        if (category === 'health') return 'Health & Fitness'
        return 'Other'
    }

    return (
        <DashboardLayout>
            <button
                onClick={() => navigate('/list-product')}
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-[#5E35B1] mb-5 cursor-pointer transition-colors"
            >
                <ChevronLeftIcon fontSize="small" />
                Back to products
            </button>

            {loading ? (
                <div className='bg-white rounded-2xl border border-slate-200 p-16 flex flex-col items-center justify-center gap-3'>
                    <CircularProgress size={30} sx={{ color: '#5E35B1' }} />
                    <p className='text-sm text-slate-500 font-medium'>Loading product...</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 lg:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                        {/* Image Box */}
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 flex items-center justify-center min-h-[280px] sm:min-h-[380px]">
                            {product.image && (
                                <img
                                    src={`${API_URL}/${product.image}`}
                                    alt={product.productName}
                                    className="w-full max-h-[360px] object-contain"
                                />
                            )}
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col gap-5">
                            <div className='flex flex-wrap items-center gap-2.5'>
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3EEFF] text-[#5E35B1]">
                                    {getCategoryLabel(product.category)}
                                </span>

                                {product.stock === 'in_stock' ? (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                                        <span className='w-1.5 h-1.5 rounded-full bg-emerald-500'></span>
                                        In Stock
                                    </span>
                                ) : product.stock === 'unavailable' ? (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                                        <span className='w-1.5 h-1.5 rounded-full bg-red-500'></span>
                                        Unavailable
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                                        <span className='w-1.5 h-1.5 rounded-full bg-amber-500'></span>
                                        To be announced
                                    </span>
                                )}
                            </div>

                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                                    {product.productName}
                                </h1>
                                <p className="text-sm text-slate-500 mt-2">
                                    Brand: <span className="text-slate-800 font-semibold">{product.manufactureName}</span>
                                </p>
                            </div>

                            <div className='py-4 border-y border-slate-100'>
                                <p className='text-xs uppercase font-semibold text-slate-400 mb-1'>Price</p>
                                <span className="text-3xl font-bold text-slate-900">
                                    ₹{product.price}
                                </span>
                            </div>

                            <div>
                                <p className='text-xs uppercase font-semibold text-slate-400 mb-2'>Description</p>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            <div className="pt-2">
                                <button
                                    disabled={product.stock !== 'in_stock'}
                                    onClick={handleAddToCart}
                                    className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm transition-colors ${
                                        product.stock === 'in_stock'
                                            ? 'bg-[#5E35B1] hover:bg-[#4C2899] text-white cursor-pointer shadow-sm'
                                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                    }`}
                                >
                                    <ShoppingCartIcon fontSize='small' />
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <ToastContainer />
        </DashboardLayout>
    )
}

export default SingleProduct
