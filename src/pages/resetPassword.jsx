import React, { useState } from 'react'
import logo from '../assets/Images/logo.svg'
import { IconButton, InputAdornment, TextField } from '@mui/material';
import { toast, ToastContainer } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import axios from 'axios';

function ResetPassword() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState({
        newPassword: '',
        confirmPassword: ''
    })

    const { state } = useLocation()
    const email = state?.email;

    const handleChange = (e) => {
        const { name, value } = e.target
        setPassword({
            ...password,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            toast.error('New & confirm password does not match')
            return
        }

        try {
            const response = await axios.post(`${API_URL}/resetPassword`, { password, email });
            if (response.data) {
                navigate('/', { state: { message: response.data.message } })
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to reset password')
        }
    }

    return (
        <div className='min-h-screen w-full flex items-center justify-center bg-[#F6F7FB] p-4'>
            <div className='p-7 sm:p-9 rounded-2xl bg-white w-full max-w-md shadow-sm border border-slate-200'>
                <div className='flex justify-center mb-6'>
                    <img src={logo} alt="Logo" className='h-9' />
                </div>

                <div className='text-center mb-7'>
                    <h1 className='text-2xl font-bold text-slate-900 mb-1.5'>Reset Password</h1>
                    <p className='text-slate-500 text-sm'>Enter your new password below.</p>
                </div>

                <form className='flex flex-col gap-2' onSubmit={handleSubmit}>
                    <TextField
                        label="New Password"
                        variant="outlined"
                        size="small"
                        fullWidth
                        name='newPassword'
                        value={password.newPassword}
                        onChange={handleChange}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: '10px' } }}
                    />

                    <TextField
                        label="Confirm Password"
                        variant="outlined"
                        size="small"
                        fullWidth
                        type={showPassword ? "text" : "password"}
                        name='confirmPassword'
                        value={password.confirmPassword}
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

                    <button
                        type='submit'
                        className='w-full bg-[#5E35B1] hover:bg-[#4C2899] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors cursor-pointer shadow-sm mt-2'
                    >
                        Reset Password
                    </button>

                    <div className='text-center pt-1'>
                        <button
                            type='button'
                            onClick={() => navigate('/')}
                            className='text-sm text-slate-500 hover:text-[#5E35B1] font-medium transition-colors cursor-pointer'
                        >
                            ← Back to Sign In
                        </button>
                    </div>
                </form>
            </div>

            <ToastContainer />
        </div>
    )
}

export default ResetPassword
