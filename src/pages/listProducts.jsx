import React, { useEffect, useState } from 'react'
import DashboardLayout from './dashboardLayout'
import { Link, useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { ToastContainer, toast } from 'react-toastify';
import emptyBox from '../assets/Images/emptyBox.png'
import { CircularProgress } from '@mui/material';
import api from '../api/axios';

function ListProducts() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const user = JSON.parse(localStorage.getItem('user'));
    const isAdmin = user?.role === 'admin';

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                const response = await api.get(`/products`);
                setProducts(response.data.products || []);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchProducts();
    }, [])

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        e.preventDefault();

        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter((product) => product._id !== id));
            toast.success('Product deleted successfully!');
        } catch (error) {
            console.error('Error deleting product:', error);
            toast.error('Failed to delete product');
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

    const getCategoryColor = (category) => {
        if (category === 'electronics') return 'bg-blue-50 text-blue-700'
        if (category === 'home') return 'bg-amber-50 text-amber-700'
        if (category === 'fashion') return 'bg-pink-50 text-pink-700'
        if (category === 'books') return 'bg-emerald-50 text-emerald-700'
        if (category === 'health') return 'bg-teal-50 text-teal-700'
        return 'bg-slate-100 text-slate-700'
    }

    return (
        <DashboardLayout>
            {/* Header Bar */}
            <div className='bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                <div>
                    <h1 className='font-bold text-slate-900 text-xl sm:text-2xl'>Products</h1>
                    <p className='text-slate-500 text-sm mt-0.5'>
                        {products.length} {products.length === 1 ? 'product' : 'products'} in catalog
                    </p>
                </div>

                {isAdmin && (
                    <button
                        onClick={() => navigate('/add-product')}
                        className='flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#5E35B1] hover:bg-[#4C2899] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer shadow-sm'
                    >
                        <AddIcon fontSize='small' />
                        Add Product
                    </button>
                )}
            </div>

            {loading ? (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-16 flex flex-col items-center justify-center gap-3'>
                    <CircularProgress size={30} sx={{ color: '#5E35B1' }} />
                    <p className='text-slate-500 text-sm font-medium'>Loading products...</p>
                </div>
            ) : products.length > 0 ? (
                <div className='mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
                    {products.map((product) => (
                        <Link
                            to={`/single-product/${product._id}`}
                            key={product._id}
                            className='group bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-[#5E35B1]/40 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col'
                        >
                            {/* Product Image */}
                            <div className='h-52 bg-slate-50 p-5 flex items-center justify-center border-b border-slate-100'>
                                <img
                                    src={`${API_URL}/${product.image}`}
                                    alt={product.productName}
                                    className='w-full h-full object-contain group-hover:scale-105 transition-transform duration-300'
                                />
                            </div>

                            {/* Product Details */}
                            <div className='p-5 flex-1 flex flex-col'>
                                <div className='flex items-center justify-between gap-2 mb-2'>
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getCategoryColor(product.category)}`}>
                                        {getCategoryLabel(product.category)}
                                    </span>

                                    {product.stock === 'in_stock' ? (
                                        <span className='inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600'>
                                            <span className='w-1.5 h-1.5 rounded-full bg-emerald-500'></span>
                                            In Stock
                                        </span>
                                    ) : product.stock === 'unavailable' ? (
                                        <span className='inline-flex items-center gap-1.5 text-xs font-semibold text-red-600'>
                                            <span className='w-1.5 h-1.5 rounded-full bg-red-500'></span>
                                            Unavailable
                                        </span>
                                    ) : (
                                        <span className='inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600'>
                                            <span className='w-1.5 h-1.5 rounded-full bg-amber-500'></span>
                                            TBA
                                        </span>
                                    )}
                                </div>

                                <h3 className='text-base font-bold text-slate-900 line-clamp-1'>
                                    {product.productName}
                                </h3>
                                <p className='text-xs text-slate-500 mt-0.5'>
                                    {product.manufactureName}
                                </p>

                                <p className='text-slate-600 text-xs leading-relaxed line-clamp-2 mt-3 flex-1'>
                                    {product.description}
                                </p>

                                <div className='flex items-center justify-between pt-4 mt-4 border-t border-slate-100'>
                                    <p className='text-xl font-bold text-slate-900'>
                                        ₹{product.price}
                                    </p>

                                    {isAdmin && (
                                        <div className='flex items-center gap-2'>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    navigate(`/edit-product/${product._id}`)
                                                }}
                                                className='p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors cursor-pointer'
                                                title="Edit product"
                                            >
                                                <EditIcon sx={{ fontSize: 18 }} />
                                            </button>
                                            <button
                                                onClick={(e) => handleDelete(product._id, e)}
                                                className='p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors cursor-pointer'
                                                title="Delete product"
                                            >
                                                <DeleteIcon sx={{ fontSize: 18 }} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-14 flex flex-col items-center justify-center gap-4 text-center'>
                    <img src={emptyBox} alt="Empty Box" className='w-24 opacity-90' />
                    <div>
                        <h2 className='font-bold text-slate-900 text-lg'>No products found</h2>
                        <p className='text-sm text-slate-500 mt-1'>Start building your catalog by adding a product.</p>
                    </div>
                    {isAdmin && (
                        <button
                            className='px-5 py-2.5 rounded-xl cursor-pointer bg-[#5E35B1] text-white text-sm font-semibold hover:bg-[#4C2899] transition-colors'
                            onClick={() => navigate('/add-product')}
                        >
                            Add Product
                        </button>
                    )}
                </div>
            )}

            <ToastContainer />
        </DashboardLayout>
    )
}

export default ListProducts
