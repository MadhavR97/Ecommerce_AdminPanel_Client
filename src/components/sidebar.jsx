import React, { useState } from 'react'
import logo from '../assets/Images/logolight.svg'
import logoIcon from '../assets/Images/LogoIcon.svg'
import SpeedIcon from '@mui/icons-material/Speed';
import PeopleIcon from '@mui/icons-material/People';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import AddBoxIcon from '@mui/icons-material/AddBox';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Collapse } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

function Sidebar({ toggleSidebar, setToggleSidebar }) {
    const navigate = useNavigate()
    const location = useLocation()
    const [productExpanded, setProductExpanded] = useState(true)

    const user = JSON.parse(localStorage.getItem("user"))
    const isAdmin = user?.role === 'admin'

    // Helper to check if a route is currently active
    const isActive = (path) => location.pathname === path

    const navItemClass = (active) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200 ${
            active
                ? 'bg-[#5E35B1] text-white shadow-sm shadow-purple-900/30'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
        }`

    const handleNavigate = (path) => {
        navigate(path)
        // Close sidebar automatically on small screens after navigating
        if (window.innerWidth < 768) {
            setToggleSidebar(false)
        }
    }

    const renderNavLinks = (isExpanded) => (
        <div className='flex flex-col gap-6 px-3 py-4'>
            {/* Main Section */}
            <div>
                {isExpanded && (
                    <p className='px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400'>
                        Overview
                    </p>
                )}
                <div className={navItemClass(isActive('/dashboard'))} onClick={() => handleNavigate('/dashboard')}>
                    <SpeedIcon fontSize='small' />
                    {isExpanded && <span className='truncate'>Dashboard</span>}
                </div>
            </div>

            {/* Admin Management */}
            {isAdmin && (
                <div>
                    {isExpanded && (
                        <p className='px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400'>
                            Management
                        </p>
                    )}
                    <div className={navItemClass(isActive('/user-management'))} onClick={() => handleNavigate('/user-management')}>
                        <PeopleIcon fontSize='small' />
                        {isExpanded && <span className='truncate'>Users</span>}
                    </div>
                </div>
            )}

            {/* Catalog Section */}
            <div>
                {isExpanded && (
                    <div
                        className='flex items-center justify-between px-3 mb-2 cursor-pointer text-slate-400 hover:text-slate-200'
                        onClick={() => setProductExpanded(!productExpanded)}
                    >
                        <p className='text-[11px] font-semibold uppercase tracking-wider'>Catalog</p>
                        {productExpanded ? <ExpandLessIcon fontSize='small' /> : <ExpandMoreIcon fontSize='small' />}
                    </div>
                )}

                <Collapse in={!isExpanded || productExpanded} timeout="auto">
                    <div className='flex flex-col gap-1.5'>
                        <div className={navItemClass(isActive('/list-product'))} onClick={() => handleNavigate('/list-product')}>
                            <Inventory2Icon fontSize='small' />
                            {isExpanded && <span className='truncate'>All Products</span>}
                        </div>

                        {isAdmin && (
                            <div className={navItemClass(isActive('/add-product'))} onClick={() => handleNavigate('/add-product')}>
                                <AddBoxIcon fontSize='small' />
                                {isExpanded && <span className='truncate'>Add Product</span>}
                            </div>
                        )}
                    </div>
                </Collapse>
            </div>

            {/* Orders Section */}
            <div>
                {isExpanded && (
                    <p className='px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400'>
                        Orders
                    </p>
                )}
                <div className={navItemClass(isActive('/cart'))} onClick={() => handleNavigate('/cart')}>
                    <ShoppingCartIcon fontSize='small' />
                    {isExpanded && <span className='truncate'>Shopping Cart</span>}
                </div>
            </div>
        </div>
    )

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className={`hidden md:flex flex-col h-full bg-[#111827] border-r border-slate-800 transition-all duration-300 shrink-0 ${
                    toggleSidebar ? 'w-64' : 'w-20'
                }`}
            >
                <div className='h-18 px-5 py-5 flex items-center border-b border-slate-800/80'>
                    {toggleSidebar ? (
                        <img
                            src={logo}
                            alt="Logo"
                            className='h-8 cursor-pointer'
                            onClick={() => navigate('/dashboard')}
                        />
                    ) : (
                        <img
                            src={logoIcon}
                            alt="Logo"
                            className='h-8 w-8 mx-auto cursor-pointer'
                            onClick={() => navigate('/dashboard')}
                        />
                    )}
                </div>

                <div className='flex-1 overflow-y-auto'>
                    {renderNavLinks(toggleSidebar)}
                </div>

                {toggleSidebar && user && (
                    <div className='p-4 border-t border-slate-800/80'>
                        <div className='rounded-xl bg-white/5 px-3 py-2.5'>
                            <p className='text-xs text-slate-400'>Signed in as</p>
                            <p className='text-sm font-semibold text-white truncate'>
                                {user.firstname} {user.lastname}
                            </p>
                            <span className='inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold uppercase rounded-full bg-purple-500/20 text-purple-300'>
                                {user.role}
                            </span>
                        </div>
                    </div>
                )}
            </aside>

            {/* Mobile Backdrop */}
            {toggleSidebar && (
                <div
                    className='fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 md:hidden'
                    onClick={() => setToggleSidebar(false)}
                />
            )}

            {/* Mobile Sidebar Drawer */}
            <aside
                className={`fixed top-0 left-0 h-full w-72 bg-[#111827] z-50 flex flex-col md:hidden transition-transform duration-300 shadow-2xl ${
                    toggleSidebar ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className='px-5 py-5 flex items-center justify-between border-b border-slate-800'>
                    <img src={logo} alt="Logo" className='h-8' />
                    <button
                        onClick={() => setToggleSidebar(false)}
                        className='p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer'
                        aria-label="Close sidebar"
                    >
                        <CloseIcon fontSize='small' />
                    </button>
                </div>

                <div className='flex-1 overflow-y-auto'>
                    {renderNavLinks(true)}
                </div>
            </aside>
        </>
    )
}

export default Sidebar
