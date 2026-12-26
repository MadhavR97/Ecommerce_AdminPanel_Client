import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PeopleIcon from '@mui/icons-material/People';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddIcon from '@mui/icons-material/Add';
import { CircularProgress } from '@mui/material';
import DashboardLayout from './dashboardLayout'
import api from '../api/axios'

function Dashboard() {
    const API_URL = import.meta.env.VITE_API_URL
    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem("user"))
    const username = user?.firstname || 'User'
    const isAdmin = user?.role === 'admin'

    const [products, setProducts] = useState([])
    const [usersCount, setUsersCount] = useState(null)
    const [cartCount, setCartCount] = useState(0)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setLoading(true)

            // Fetch real products
            const productRes = await api.get('/products')
            const productList = productRes.data.products || []
            setProducts(productList)

            // Fetch real users count (admin only)
            if (isAdmin) {
                try {
                    const userRes = await api.get('/getUsers')
                    const userList = userRes.data.users || []
                    setUsersCount(userList.length)
                } catch (err) {
                    console.error('Error fetching users count:', err)
                }
            }

            // Fetch real cart count for current user
            if (user?._id) {
                try {
                    const cartRes = await api.get(`/cart/${user._id}`)
                    const cartItems = (cartRes.data.items || []).filter((item) => item.product)
                    setCartCount(cartItems.length)
                } catch (err) {
                    console.error('Error fetching cart count:', err)
                }
            }
        } catch (error) {
            console.error('Error loading dashboard:', error)
        } finally {
            setLoading(false)
        }
    }

    const totalProducts = products.length
    const inStockCount = products.filter((item) => item.stock === 'in_stock').length
    const recentProducts = products.slice(0, 5)

    return (
        <DashboardLayout>
            {/* Welcome Banner */}
            <div className='rounded-2xl p-6 sm:p-7 bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
                <div>
                    <h1 className='text-2xl sm:text-3xl font-bold text-slate-900'>
                        Welcome back, <span className='text-[#5E35B1]'>{username}</span>
                    </h1>
                    <p className='text-slate-500 text-sm mt-1.5'>
                        Here is a live overview of your store products, users, and cart activity.
                    </p>
                </div>

                <div className='flex flex-wrap items-center gap-3'>
                    <button
                        onClick={() => navigate('/list-product')}
                        className='px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors text-sm font-semibold cursor-pointer'
                    >
                        View Products
                    </button>
                    {isAdmin && (
                        <button
                            onClick={() => navigate('/add-product')}
                            className='px-4 py-2.5 bg-[#5E35B1] text-white rounded-xl hover:bg-[#4C2899] transition-colors text-sm font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm'
                        >
                            <AddIcon fontSize='small' />
                            Add Product
                        </button>
                    )}
                </div>
            </div>

            {loading ? (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-16 flex flex-col items-center justify-center gap-3'>
                    <CircularProgress size={32} sx={{ color: '#5E35B1' }} />
                    <p className='text-sm text-slate-500 font-medium'>Loading dashboard data...</p>
                </div>
            ) : (
                <>
                    {/* Stats Grid */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6'>
                        {/* Total Products */}
                        <div
                            onClick={() => navigate('/list-product')}
                            className='bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#5E35B1]/40 hover:shadow-md transition-all cursor-pointer'
                        >
                            <div className='flex items-center justify-between'>
                                <div className='w-11 h-11 rounded-xl bg-[#F3EEFF] text-[#5E35B1] flex items-center justify-center'>
                                    <Inventory2Icon fontSize='small' />
                                </div>
                                <span className='text-xs font-medium text-slate-400'>Catalog</span>
                            </div>
                            <p className='text-sm font-medium text-slate-500 mt-4'>Total Products</p>
                            <h2 className='text-3xl font-bold text-slate-900 mt-1'>{totalProducts}</h2>
                        </div>

                        {/* In Stock Products */}
                        <div
                            onClick={() => navigate('/list-product')}
                            className='bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer'
                        >
                            <div className='flex items-center justify-between'>
                                <div className='w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center'>
                                    <CheckCircleIcon fontSize='small' />
                                </div>
                                <span className='text-xs font-medium text-emerald-600'>Available</span>
                            </div>
                            <p className='text-sm font-medium text-slate-500 mt-4'>In Stock</p>
                            <h2 className='text-3xl font-bold text-slate-900 mt-1'>{inStockCount}</h2>
                        </div>

                        {/* Total Users (Admin) */}
                        {isAdmin && (
                            <div
                                onClick={() => navigate('/user-management')}
                                className='bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all cursor-pointer'
                            >
                                <div className='flex items-center justify-between'>
                                    <div className='w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center'>
                                        <PeopleIcon fontSize='small' />
                                    </div>
                                    <span className='text-xs font-medium text-slate-400'>Accounts</span>
                                </div>
                                <p className='text-sm font-medium text-slate-500 mt-4'>Total Users</p>
                                <h2 className='text-3xl font-bold text-slate-900 mt-1'>
                                    {usersCount !== null ? usersCount : '—'}
                                </h2>
                            </div>
                        )}

                        {/* Cart Items */}
                        <div
                            onClick={() => navigate('/cart')}
                            className='bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-amber-300 hover:shadow-md transition-all cursor-pointer'
                        >
                            <div className='flex items-center justify-between'>
                                <div className='w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center'>
                                    <ShoppingCartIcon fontSize='small' />
                                </div>
                                <span className='text-xs font-medium text-slate-400'>Your Cart</span>
                            </div>
                            <p className='text-sm font-medium text-slate-500 mt-4'>Cart Items</p>
                            <h2 className='text-3xl font-bold text-slate-900 mt-1'>{cartCount}</h2>
                        </div>
                    </div>

                    {/* Recent Products Table */}
                    <div className='mt-6 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden'>
                        <div className='px-6 py-4 border-b border-slate-100 flex items-center justify-between'>
                            <div>
                                <h2 className='text-base font-bold text-slate-900'>Recent Products</h2>
                                <p className='text-xs text-slate-500 mt-0.5'>Latest items from your product catalog</p>
                            </div>
                            <button
                                onClick={() => navigate('/list-product')}
                                className='text-xs font-semibold text-[#5E35B1] hover:text-[#4C2899] flex items-center gap-1 cursor-pointer'
                            >
                                View all
                                <ArrowForwardIcon sx={{ fontSize: 14 }} />
                            </button>
                        </div>

                        {recentProducts.length > 0 ? (
                            <div className='overflow-x-auto'>
                                <table className='w-full text-left border-collapse min-w-[600px]'>
                                    <thead>
                                        <tr className='bg-slate-50 text-slate-500 text-xs uppercase tracking-wider'>
                                            <th className='px-6 py-3 font-semibold'>Product</th>
                                            <th className='px-6 py-3 font-semibold'>Category</th>
                                            <th className='px-6 py-3 font-semibold'>Price</th>
                                            <th className='px-6 py-3 font-semibold'>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className='divide-y divide-slate-100 text-sm'>
                                        {recentProducts.map((product) => (
                                            <tr
                                                key={product._id}
                                                onClick={() => navigate(`/single-product/${product._id}`)}
                                                className='hover:bg-slate-50/80 transition-colors cursor-pointer'
                                            >
                                                <td className='px-6 py-3.5'>
                                                    <div className='flex items-center gap-3'>
                                                        <img
                                                            src={`${API_URL}/${product.image}`}
                                                            alt={product.productName}
                                                            className='w-10 h-10 rounded-lg object-contain bg-slate-50 border border-slate-100 p-1 shrink-0'
                                                        />
                                                        <div className='min-w-0'>
                                                            <p className='font-semibold text-slate-800 truncate'>{product.productName}</p>
                                                            <p className='text-xs text-slate-500 truncate'>{product.manufactureName}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className='px-6 py-3.5 capitalize text-slate-600'>
                                                    {product.category || 'Other'}
                                                </td>
                                                <td className='px-6 py-3.5 font-semibold text-slate-900'>
                                                    ₹{product.price}
                                                </td>
                                                <td className='px-6 py-3.5'>
                                                    {product.stock === 'in_stock' ? (
                                                        <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700'>
                                                            <span className='w-1.5 h-1.5 rounded-full bg-emerald-500'></span>
                                                            In Stock
                                                        </span>
                                                    ) : product.stock === 'unavailable' ? (
                                                        <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700'>
                                                            <span className='w-1.5 h-1.5 rounded-full bg-red-500'></span>
                                                            Unavailable
                                                        </span>
                                                    ) : (
                                                        <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700'>
                                                            <span className='w-1.5 h-1.5 rounded-full bg-amber-500'></span>
                                                            TBA
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className='p-10 text-center'>
                                <p className='text-sm text-slate-500'>No products found yet.</p>
                            </div>
                        )}
                    </div>
                </>
            )}
        </DashboardLayout>
    )
}

export default Dashboard
