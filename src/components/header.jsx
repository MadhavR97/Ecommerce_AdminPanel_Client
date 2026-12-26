import { useEffect, useState } from 'react'
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search'
import LogoutIcon from '@mui/icons-material/Logout';
import CloseIcon from '@mui/icons-material/Close';
import { Badge, useMediaQuery, useTheme } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AiAssistant from './AiAssistant';

function Header({ toggleSidebar, setToggleSidebar }) {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const [openProfile, setOpenProfile] = useState(false)
    const [searchInput, setSearchInput] = useState('')
    const [mobileSearch, setMobileSearch] = useState(false);
    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])

    const user = JSON.parse(localStorage.getItem("user"))
    const userInitials = user?.firstname && user?.lastname
        ? `${user.firstname[0].toUpperCase()}${user.lastname[0].toUpperCase()}`
        : 'U';
    const userFullName = user ? `${user.firstname} ${user.lastname}` : 'Guest User';
    const userEmail = user ? user.email : 'guest@example.com';

    useEffect(() => {
        const closeProfileMenu = () => {
            setOpenProfile(false)
        }
        if (openProfile) {
            document.addEventListener('click', closeProfileMenu);
        }
        return () => {
            document.removeEventListener('click', closeProfileMenu);
        }
    }, [openProfile])

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${API_URL}/products`)
            setProducts(response.data.products || [])
        } catch (error) {
            console.error('Error fetching products:', error)
        }
    }

    const handleChange = (e) => {
        const value = e.target.value
        setSearchInput(value)

        const matches = products.filter(product =>
            product.productName.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredProducts(matches)
    }

    const handleLogout = () => {
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <header className='h-18 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30 shrink-0'>
            {/* Left side: Menu toggle + Search */}
            <div className='flex items-center gap-3 flex-1 min-w-0 relative'>
                <button
                    onClick={() => setToggleSidebar(!toggleSidebar)}
                    className='p-2 rounded-xl text-slate-600 hover:text-[#5E35B1] hover:bg-[#F3EEFF] transition-colors cursor-pointer'
                    aria-label="Toggle sidebar"
                >
                    <MenuIcon fontSize='small' />
                </button>

                {/* Desktop Search */}
                <div className='hidden md:flex items-center gap-2 bg-[#F6F7FB] border border-slate-200 focus-within:border-[#5E35B1] focus-within:ring-2 focus-within:ring-[#5E35B1]/15 rounded-xl px-3.5 h-10 w-full max-w-sm transition-all'>
                    <SearchIcon className='text-slate-400' fontSize='small' />
                    <input
                        type='text'
                        placeholder='Search products...'
                        value={searchInput}
                        onChange={handleChange}
                        className='w-full bg-transparent outline-none text-sm text-slate-800 placeholder-slate-400'
                    />
                    {searchInput && (
                        <button
                            onClick={() => { setSearchInput(''); setFilteredProducts([]) }}
                            className='text-slate-400 hover:text-slate-600 cursor-pointer'
                        >
                            <CloseIcon sx={{ fontSize: 16 }} />
                        </button>
                    )}
                </div>

                {/* Desktop Search Results Dropdown */}
                {searchInput && (
                    <div className='hidden md:block w-full max-w-sm max-h-72 overflow-y-auto shadow-lg border border-slate-200 absolute top-13 left-12 rounded-2xl bg-white z-50 p-2'>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map(product => (
                                <div
                                    key={product._id}
                                    className='flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F6F7FB] cursor-pointer transition-colors'
                                    onClick={() => {
                                        navigate(`/single-product/${product._id}`)
                                        setSearchInput('')
                                    }}
                                >
                                    <img
                                        src={`${API_URL}/${product.image}`}
                                        alt={product.productName}
                                        className='w-10 h-10 object-contain rounded-lg bg-slate-50 border border-slate-100 p-1'
                                    />
                                    <div className='min-w-0 flex-1'>
                                        <p className='text-sm font-medium text-slate-800 truncate'>{product.productName}</p>
                                        <p className='text-xs font-semibold text-[#5E35B1]'>₹{product.price}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 text-sm text-center py-4">No products found</p>
                        )}
                    </div>
                )}
            </div>

            {/* Right side: AI Assistant, Mobile Search, Notifications, Profile */}
            <div className='flex items-center gap-2 sm:gap-3 shrink-0'>
                <AiAssistant />

                {isMobile && (
                    <button
                        onClick={() => setMobileSearch(true)}
                        className='p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer'
                        aria-label="Search"
                    >
                        <SearchIcon fontSize='small' />
                    </button>
                )}

                <button
                    className='p-2 rounded-xl text-slate-600 hover:text-[#5E35B1] hover:bg-[#F3EEFF] transition-colors cursor-pointer'
                    aria-label="Notifications"
                >
                    <Badge color="secondary" variant="dot">
                        <NotificationsIcon fontSize='small' />
                    </Badge>
                </button>

                {/* User Profile Button */}
                <div className='relative'>
                    <button
                        className='flex items-center gap-2.5 p-1 pr-1 sm:pr-3 rounded-full hover:bg-slate-100 transition-colors cursor-pointer'
                        onClick={(e) => { e.stopPropagation(); setOpenProfile(!openProfile) }}
                    >
                        <div className="w-9 h-9 bg-[#5E35B1] rounded-full flex items-center justify-center text-white font-semibold text-xs shadow-sm">
                            {userInitials}
                        </div>
                        <div className='hidden sm:block text-left'>
                            <p className='text-xs font-semibold text-slate-800 leading-tight'>{userFullName}</p>
                            <p className='text-[11px] text-slate-500 capitalize leading-tight'>{user?.role || 'user'}</p>
                        </div>
                    </button>

                    {openProfile && (
                        <div
                            className="absolute right-0 top-13 bg-white z-50 rounded-2xl shadow-xl border border-slate-200 min-w-[260px] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="px-4 py-4 border-b border-slate-100 bg-[#F6F7FB]/60">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#5E35B1] rounded-full flex items-center justify-center shrink-0">
                                        <span className="text-white font-semibold text-sm">{userInitials}</span>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-slate-900 truncate">{userFullName}</p>
                                        <p className="text-xs text-slate-500 truncate">{userEmail}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-2">
                                <button
                                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 cursor-pointer transition-colors rounded-xl font-medium"
                                    onClick={handleLogout}
                                >
                                    <LogoutIcon fontSize="small" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile Fullscreen Search */}
            {isMobile && (
                <div className={`fixed inset-0 w-full h-screen bg-white z-50 transition-transform duration-300 ${mobileSearch ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="bg-[#5E35B1] p-4 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-white font-semibold text-base">Search Products</h2>
                            <button
                                onClick={() => setMobileSearch(false)}
                                className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                            >
                                <CloseIcon fontSize='small' />
                            </button>
                        </div>

                        <div className="relative">
                            <SearchIcon className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fontSize='small' />
                            <input
                                type="text"
                                placeholder="Search for products..."
                                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white outline-none text-sm text-slate-800 placeholder-slate-400"
                                onChange={handleChange}
                                value={searchInput}
                            />
                            {searchInput && (
                                <button
                                    onClick={() => { setSearchInput(''); setFilteredProducts([]) }}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                                >
                                    <CloseIcon sx={{ fontSize: 16 }} />
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="h-[calc(100vh-110px)] overflow-y-auto bg-[#F6F7FB] p-4">
                        {searchInput ? (
                            filteredProducts.length > 0 ? (
                                <div className="space-y-2">
                                    {filteredProducts.map(product => (
                                        <div
                                            key={product._id}
                                            className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-3 cursor-pointer"
                                            onClick={() => {
                                                navigate(`/single-product/${product._id}`);
                                                setMobileSearch(false);
                                            }}
                                        >
                                            <img
                                                src={`${API_URL}/${product.image}`}
                                                alt={product.productName}
                                                className="w-12 h-12 object-contain rounded-lg bg-slate-50 p-1"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-slate-900 truncate">{product.productName}</p>
                                                <p className="text-xs font-bold text-[#5E35B1] mt-0.5">₹{product.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-slate-500 text-sm mt-10">No products matching "{searchInput}"</p>
                            )
                        ) : (
                            <p className="text-center text-slate-400 text-sm mt-10">Type to search for products...</p>
                        )}
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header
