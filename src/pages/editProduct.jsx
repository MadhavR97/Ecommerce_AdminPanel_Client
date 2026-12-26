import React, { useEffect, useState } from 'react'
import DashboardLayout from './dashboardLayout'
import BackupIcon from '@mui/icons-material/Backup';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

function EditProduct() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()
    const { id } = useParams();

    const [image, setImage] = useState(null);
    const [imageName, setImageName] = useState('')
    const [imagePreview, setImagePreview] = useState(null);
    const [productData, setProductData] = useState({
        productName: '',
        manufactureName: '',
        price: '',
        description: '',
        category: '',
        stock: ''
    })

    useEffect(() => {
        fetchProduct();
    }, [id])

    const fetchProduct = async () => {
        try {
            const response = await api.get(`/products/${id}`);
            const product = response.data.product;

            setProductData({
                productName: product.productName,
                manufactureName: product.manufactureName,
                price: product.price,
                description: product.description,
                category: product.category,
                stock: product.stock
            });
            setImagePreview(`${API_URL}/${product.image}`);
            setImageName(product.image);
        } catch (error) {
            console.error('Error fetching product:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target
        setProductData((prevData) => ({
            ...prevData,
            [name]: value,
        }))
    }

    const handleChangeFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageName(file.name);
            setImagePreview(URL.createObjectURL(file));
            setImage(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('productName', productData.productName);
        formData.append('manufactureName', productData.manufactureName);
        formData.append('price', productData.price);
        formData.append('description', productData.description);
        formData.append('category', productData.category);
        formData.append('stock', productData.stock);
        if (image) {
            formData.append('image', image);
        }

        try {
            await api.put(`/products/${id}`, formData);
            toast.success('Product updated successfully!');
            setTimeout(() => {
                navigate('/list-product');
            }, 1500);
        } catch (error) {
            console.error('Error updating product:', error);
            toast.error('Error updating product!');
        }
    }

    const inputClass = "w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl outline-none focus:border-[#5E35B1] focus:ring-2 focus:ring-[#5E35B1]/15 transition-all text-slate-800 placeholder-slate-400"

    return (
        <DashboardLayout>
            <form onSubmit={handleSubmit}>
                {/* Header Bar */}
                <div className='bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                    <div>
                        <h1 className='font-bold text-slate-900 text-xl sm:text-2xl'>Edit Product</h1>
                        <p className='text-sm text-slate-500 mt-0.5'>Update product details and inventory status</p>
                    </div>

                    <div className='flex items-center gap-3'>
                        <button
                            type="button"
                            onClick={() => navigate('/list-product')}
                            className='px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-semibold cursor-pointer transition-colors'
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className='px-5 py-2.5 rounded-xl cursor-pointer bg-[#5E35B1] hover:bg-[#4C2899] text-white text-sm font-semibold transition-colors shadow-sm'
                        >
                            Update Product
                        </button>
                    </div>
                </div>

                {/* Form Layout */}
                <div className='mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    {/* Left: Basic Info */}
                    <div className='lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5'>
                        <h2 className='text-base font-bold text-slate-900 border-b border-slate-100 pb-3'>
                            Basic Information
                        </h2>

                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-slate-700">Product Name</label>
                            <input
                                type="text"
                                name='productName'
                                value={productData.productName}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                            <div>
                                <label className="block mb-1.5 text-sm font-semibold text-slate-700">Manufacturer Name</label>
                                <input
                                    type="text"
                                    name='manufactureName'
                                    value={productData.manufactureName}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className="block mb-1.5 text-sm font-semibold text-slate-700">Price (₹)</label>
                                <input
                                    type="text"
                                    name='price'
                                    value={productData.price}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1.5 text-sm font-semibold text-slate-700">Product Description</label>
                            <textarea
                                rows="5"
                                name='description'
                                onChange={handleChange}
                                value={productData.description}
                                placeholder="Write product description here..."
                                className={inputClass}
                            />
                        </div>
                    </div>

                    {/* Right: Image, Category, Stock */}
                    <div className='space-y-6'>
                        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs">
                            <h2 className="text-base font-bold text-slate-900 mb-4">Product Image</h2>

                            <label className="flex flex-col items-center justify-center gap-2 w-full p-6 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-[#5E35B1] hover:bg-[#F3EEFF]/40 transition text-center overflow-hidden">
                                <BackupIcon className="text-[#5E35B1]" />
                                <span className="text-xs font-medium text-slate-600 truncate w-full">
                                    {imageName || 'Click to upload image'}
                                </span>
                                <input type="file" accept="image/*" className="hidden" onChange={handleChangeFile} />
                            </label>

                            {imagePreview && (
                                <div className="mt-4 bg-slate-50 border border-slate-100 rounded-xl p-3">
                                    <img src={imagePreview} alt="preview" className="w-full h-40 object-contain rounded-lg" />
                                </div>
                            )}
                        </div>

                        <div className='p-6 bg-white rounded-2xl border border-slate-200 shadow-xs'>
                            <h2 className='text-base font-bold text-slate-900 mb-4'>Category</h2>
                            <select
                                name='category'
                                onChange={handleChange}
                                value={productData.category}
                                className={inputClass}
                            >
                                <option value="">Select category...</option>
                                <option value="electronics">Electronics</option>
                                <option value="home">Home and Kitchen</option>
                                <option value="fashion">Fashion and Apparel</option>
                                <option value="books">Books and Stationery</option>
                                <option value="health">Health and Fitness</option>
                            </select>
                        </div>

                        <div className='p-6 bg-white rounded-2xl border border-slate-200 shadow-xs'>
                            <h2 className="text-base font-bold text-slate-900 mb-4">Stock Status</h2>

                            <div className="space-y-3">
                                <label htmlFor="stock_in_stock" className="flex items-center gap-3 cursor-pointer text-sm text-slate-700">
                                    <input
                                        id="stock_in_stock"
                                        type="radio"
                                        name="stock"
                                        className="h-4 w-4 accent-[#5E35B1]"
                                        checked={productData.stock === 'in_stock'}
                                        onChange={handleChange}
                                        value="in_stock"
                                    />
                                    In stock
                                </label>

                                <label htmlFor="stock_unavailable" className="flex items-center gap-3 cursor-pointer text-sm text-slate-700">
                                    <input
                                        id="stock_unavailable"
                                        type="radio"
                                        name="stock"
                                        className="h-4 w-4 accent-[#5E35B1]"
                                        checked={productData.stock === 'unavailable'}
                                        onChange={handleChange}
                                        value="unavailable"
                                    />
                                    Unavailable
                                </label>

                                <label htmlFor="stock_to_be_announced" className="flex items-center gap-3 cursor-pointer text-sm text-slate-700">
                                    <input
                                        id="stock_to_be_announced"
                                        type="radio"
                                        name="stock"
                                        className="h-4 w-4 accent-[#5E35B1]"
                                        checked={productData.stock === 'to_be_announced'}
                                        onChange={handleChange}
                                        value="to_be_announced"
                                    />
                                    To be announced
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <ToastContainer />
        </DashboardLayout>
    )
}

export default EditProduct
