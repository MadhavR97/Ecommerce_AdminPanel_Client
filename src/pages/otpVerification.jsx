import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/Images/logo.svg'
import { toast, ToastContainer } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function OtpVerification() {
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate()
    const { state } = useLocation();
    const email = state?.email;

    const Input1 = useRef(null)
    const Input2 = useRef(null)
    const Input3 = useRef(null)
    const Input4 = useRef(null)
    const Input5 = useRef(null)
    const Input6 = useRef(null)

    const [obj, setObj] = useState({
        first: '',
        second: '',
        third: '',
        fourth: '',
        fifth: '',
        sixth: ''
    })

    useEffect(() => {
        Input1.current?.focus()
        if (obj.first.length === 1) {
            Input2.current?.focus()
            if (obj.second.length === 1) {
                Input3.current?.focus()
                if (obj.third.length === 1) {
                    Input4.current?.focus()
                    if (obj.fourth.length === 1) {
                        Input5.current?.focus()
                        if (obj.fifth.length === 1) {
                            Input6.current?.focus()
                        }
                    }
                }
            }
        }
    }, [obj])

    const handleChange = (e) => {
        setObj({ ...obj, [e.target.name]: e.target.value })
    }

    const handleDown = (e) => {
        if (e.key === 'Backspace' && e.target.value === '') {
            if (e.target.name === 'sixth') Input5.current?.focus()
            else if (e.target.name === 'fifth') Input4.current?.focus()
            else if (e.target.name === 'fourth') Input3.current?.focus()
            else if (e.target.name === 'third') Input2.current?.focus()
            else if (e.target.name === 'second') Input1.current?.focus()
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${API_URL}/otpVerification`, { email, obj });
            toast.success(res.data.message);

            if (res.data.success) {
                navigate('/reset-password', { state: { email } });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    };

    const boxClass = "w-10 h-11 text-center text-base font-bold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-[#5E35B1] focus:ring-2 focus:ring-[#5E35B1]/15 transition-all"

    return (
        <div className='min-h-screen w-full flex items-center justify-center bg-[#F6F7FB] p-4'>
            <div className='p-7 sm:p-9 rounded-2xl bg-white w-full max-w-md shadow-sm border border-slate-200'>
                <div className='flex justify-center mb-6'>
                    <img src={logo} alt="Logo" className='h-9' />
                </div>

                <div className='text-center mb-7'>
                    <h1 className='text-2xl font-bold text-slate-900 mb-1.5'>OTP Verification</h1>
                    <p className='text-slate-500 text-sm leading-relaxed'>
                        Enter the 6-digit code sent to your email address.
                    </p>
                </div>

                <form className='space-y-6' onSubmit={handleSubmit}>
                    <div className="flex justify-center items-center gap-2">
                        <input type="text" name="first" className={boxClass} ref={Input1} onChange={handleChange} onKeyDown={handleDown} maxLength={1} />
                        <input type="text" name="second" className={boxClass} ref={Input2} onChange={handleChange} onKeyDown={handleDown} maxLength={1} />
                        <input type="text" name="third" className={boxClass} ref={Input3} onChange={handleChange} onKeyDown={handleDown} maxLength={1} />
                        <span className="text-slate-400 font-bold px-1">-</span>
                        <input type="text" name="fourth" className={boxClass} ref={Input4} onChange={handleChange} onKeyDown={handleDown} maxLength={1} />
                        <input type="text" name="fifth" className={boxClass} ref={Input5} onChange={handleChange} onKeyDown={handleDown} maxLength={1} />
                        <input type="text" name="sixth" className={boxClass} ref={Input6} onChange={handleChange} onKeyDown={handleDown} maxLength={1} />
                    </div>

                    <button
                        type='submit'
                        className='w-full bg-[#5E35B1] hover:bg-[#4C2899] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors cursor-pointer shadow-sm'
                    >
                        Verify OTP
                    </button>

                    <div className='text-center'>
                        <button
                            type='button'
                            onClick={() => navigate('/forgot-password')}
                            className='text-sm text-slate-500 hover:text-[#5E35B1] font-medium transition-colors cursor-pointer'
                        >
                            ← Change Email
                        </button>
                    </div>
                </form>
            </div>

            <ToastContainer />
        </div>
    )
}

export default OtpVerification
