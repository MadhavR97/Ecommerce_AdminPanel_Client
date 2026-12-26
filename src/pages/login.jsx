import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/Images/logo.svg'
import googleIcon from '../assets/Images/socialGoogle.svg'
import Divider from "@mui/material/Divider";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { FormControl, IconButton, InputAdornment, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';

function Login() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [formData, setFormData] = useState({
        role: '',
        email: '',
        password: ''
    })

    const { state } = useLocation();
    const message = state?.message;

    useEffect(() => {
        if (message) {
            toast.success(message);
        }
    }, [message])

    useEffect(() => {
        const savedData = localStorage.getItem("rememberMe");
        if (savedData) {
            try {
                const parsedData = JSON.parse(savedData);
                setFormData(prev => ({
                    ...prev,
                    email: parsedData.email || '',
                    password: parsedData.password || ''
                }));
                setRememberMe(true);
            } catch (error) {
                console.error("Error parsing saved credentials:", error);
                localStorage.removeItem("rememberMe");
            }
        }
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleCheck = (e) => {
        const isChecked = e.target.checked;
        setRememberMe(isChecked);
        if (!isChecked) {
            localStorage.removeItem("rememberMe");
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post(`/loginUser`, formData);
            toast.success(res.data.message);

            localStorage.setItem('token', res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.existUser));
            localStorage.setItem("auth", JSON.stringify(true));

            if (rememberMe) {
                localStorage.setItem("rememberMe", JSON.stringify({
                    email: formData.email,
                    password: formData.password
                }));
            } else {
                localStorage.removeItem("rememberMe");
            }

            setTimeout(() => {
                navigate('/dashboard')
            }, 1200);
        } catch (error) {
            if (error.response?.data?.message) {
                toast.error(error.response.data.message);
            } else if (error.request) {
                toast.error('Cannot connect to server. Please try again later.');
            } else {
                toast.error('Login failed. Please try again.');
            }
        }
    };

    return (
        <div className='min-h-screen w-full bg-[#F6F7FB] flex items-center justify-center p-4 sm:p-6'>
            <div className='w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-7 sm:p-9'>
                <div className='flex justify-center mb-6'>
                    <img src={logo} alt="Logo" className='h-9' />
                </div>

                <div className='text-center mb-6'>
                    <h1 className='font-bold text-slate-900 text-2xl'>Welcome back</h1>
                    <p className='text-slate-500 text-sm mt-1'>Sign in to continue to your dashboard</p>
                </div>

                <button
                    type="button"
                    className='w-full border border-slate-200 hover:bg-slate-50 py-2.5 rounded-xl flex items-center justify-center gap-2.5 transition-colors cursor-pointer'
                >
                    <img src={googleIcon} alt="Google" className='w-5 h-5' />
                    <span className='font-semibold text-slate-700 text-sm'>Continue with Google</span>
                </button>

                <div className="my-5 flex items-center gap-3">
                    <Divider className="flex-1" />
                    <span className="text-xs font-medium text-slate-400">OR</span>
                    <Divider className="flex-1" />
                </div>

                <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Role</InputLabel>
                        <Select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            label="Role"
                            required
                            sx={{ borderRadius: '10px' }}
                        >
                            <MenuItem value="admin">Admin</MenuItem>
                            <MenuItem value="user">User</MenuItem>
                        </Select>
                    </FormControl>

                    <TextField
                        label="Email Address"
                        variant="outlined"
                        size="small"
                        fullWidth
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: '10px' } }}
                    />

                    <TextField
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        variant="outlined"
                        size="small"
                        fullWidth
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: '10px' } }}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position='end'>
                                    <IconButton edge='end' size="small" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? <VisibilityIcon fontSize='small' /> : <VisibilityOffIcon fontSize='small' />}
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                    />

                    <div className='flex justify-between items-center text-sm'>
                        <label className='flex items-center gap-2 cursor-pointer text-slate-600'>
                            <input
                                type="checkbox"
                                className="w-4 h-4 accent-[#5E35B1] cursor-pointer"
                                checked={rememberMe}
                                onChange={handleCheck}
                            />
                            Remember me
                        </label>
                        <span
                            className='text-[#5E35B1] hover:underline font-medium cursor-pointer'
                            onClick={() => navigate('/forgot-password')}
                        >
                            Forgot password?
                        </span>
                    </div>

                    <button
                        type="submit"
                        className='w-full bg-[#5E35B1] hover:bg-[#4C2899] py-2.5 rounded-xl text-white font-semibold text-sm transition-colors cursor-pointer mt-1 shadow-sm'
                    >
                        Sign In
                    </button>
                </form>

                <p className='text-center text-sm text-slate-500 mt-6'>
                    Don't have an account?{' '}
                    <span
                        className='text-[#5E35B1] font-semibold hover:underline cursor-pointer'
                        onClick={() => navigate('/signup')}
                    >
                        Sign up
                    </span>
                </p>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Login
