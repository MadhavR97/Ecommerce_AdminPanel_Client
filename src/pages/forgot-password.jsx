import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import logo from '../assets/Images/logo.svg'
import axios from 'axios';
import { TextField } from '@mui/material';
import { toast, ToastContainer } from 'react-toastify';

function ForgotPassword() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()
    const [email, setEmail] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${API_URL}/forgotPassword`, { email });
            toast.success(res.data.message);

            if (res.data.success) {
                navigate('/otp-verification', { state: { email } });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className='min-h-screen w-full bg-[#F6F7FB] flex items-center justify-center p-4'>
            <div className='p-7 sm:p-9 rounded-2xl bg-white w-full max-w-md shadow-sm border border-slate-200'>
                <div className='flex justify-center mb-6'>
                    <img src={logo} alt="Logo" className='h-9' />
                </div>

                <div className='text-center mb-7'>
                    <h1 className='text-2xl font-bold text-slate-900 mb-1.5'>Forgot Password?</h1>
                    <p className='text-slate-500 text-sm leading-relaxed'>
                        Enter your email address and we'll send you an OTP to reset your password.
                    </p>
                </div>

                <form className='flex flex-col gap-2' onSubmit={handleSubmit}>
                    <TextField
                        label="Email Address"
                        variant="outlined"
                        size="small"
                        fullWidth
                        name='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: '10px' } }}
                    />

                    <button
                        type='submit'
                        className='w-full bg-[#5E35B1] hover:bg-[#4C2899] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors cursor-pointer shadow-sm'
                    >
                        Send OTP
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

export default ForgotPassword
