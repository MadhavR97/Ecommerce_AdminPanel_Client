import React, { useState } from 'react'
import logo from '../assets/Images/logo.svg'
import googleIcon from '../assets/Images/socialGoogle.svg'
import Divider from "@mui/material/Divider";
import { FormControl, IconButton, InputAdornment, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

function Signup() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        role: '',
        firstname: '',
        lastname: '',
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${API_URL}/AddUser`, formData);
            toast.success(res.data.message);
            setTimeout(() => {
                navigate("/");
            }, 2000);
        } catch (error) {
            if (error.response?.data?.message) {
                toast.error(error.response.data.message);
            } else if (error.request) {
                toast.error('Cannot connect to server. Please try again later.');
            } else {
                toast.error('Signup failed. Please try again.');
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
                    <h1 className='font-bold text-slate-900 text-2xl'>Create an account</h1>
                    <p className='text-slate-500 text-sm mt-1'>Get started with your admin panel</p>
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

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                        <TextField
                            label="First Name"
                            variant="outlined"
                            size="small"
                            fullWidth
                            name='firstname'
                            value={formData.firstname}
                            onChange={handleChange}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: '10px' } }}
                        />
                        <TextField
                            label="Last Name"
                            variant="outlined"
                            size="small"
                            fullWidth
                            name='lastname'
                            value={formData.lastname}
                            onChange={handleChange}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: '10px' } }}
                        />
                    </div>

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

                    <label className='flex items-center gap-2 text-xs text-slate-600 cursor-pointer'>
                        <input type="checkbox" className="w-4 h-4 accent-[#5E35B1] cursor-pointer" />
                        <span>I agree with the <span className='font-semibold text-slate-800 underline'>Terms & Conditions</span></span>
                    </label>

                    <button
                        type="submit"
                        className='w-full bg-[#5E35B1] hover:bg-[#4C2899] py-2.5 rounded-xl text-white font-semibold text-sm transition-colors cursor-pointer mt-1 shadow-sm'
                    >
                        Sign Up
                    </button>
                </form>

                <p className='text-center text-sm text-slate-500 mt-6'>
                    Already have an account?{' '}
                    <span
                        className='text-[#5E35B1] font-semibold hover:underline cursor-pointer'
                        onClick={() => navigate('/')}
                    >
                        Sign in
                    </span>
                </p>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Signup
