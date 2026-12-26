import React, { useState } from 'react'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import NorthIcon from '@mui/icons-material/North';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Dialog, DialogContent, DialogTitle, FormControl, MenuItem, Select } from '@mui/material';
import api from '../api/axios'

function AiAssistant() {
    const [openAi, setOpenAi] = useState(false)
    const [prompt, setPrompt] = useState('')
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(false)
    const [model, setModel] = useState('openrouter/free');

    const handleSubmitAI = async () => {
        if (!prompt.trim() || loading) return

        const userMessage = {
            role: 'user',
            content: prompt
        }

        setMessages(prev => [...prev, userMessage])
        setPrompt('')
        setLoading(true)

        try {
            const res = await api.post(`/aiAssistant`, {
                message: userMessage.content,
                model
            })

            const aiMessage = {
                role: 'assistant',
                content: res.data.reply,
            }

            setMessages(prev => [...prev, aiMessage])
        } catch (error) {
            console.error(error)
            const errorReply = error.response?.data?.reply || 'Something went wrong with AI. Please try again.'
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: errorReply, isError: true }
            ])
        } finally {
            setLoading(false)
        }
    }

    const handleClearChat = () => {
        setMessages([])
        setPrompt('')
        setModel('openrouter/free')
        setLoading(false)
    }

    return (
        <>
            <button
                onClick={() => setOpenAi(true)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all border ${
                    openAi
                        ? 'bg-[#5E35B1] text-white border-[#5E35B1]'
                        : 'bg-[#F3EEFF] text-[#5E35B1] border-[#5E35B1]/20 hover:bg-[#5E35B1] hover:text-white'
                }`}
            >
                <AutoAwesomeIcon sx={{ fontSize: 16 }} />
                <span className='hidden sm:inline whitespace-nowrap'>AI Assistant</span>
            </button>

            <Dialog
                open={openAi}
                onClose={() => setOpenAi(false)}
                maxWidth="sm"
                fullWidth
                sx={{
                    display: 'flex',
                    justifyContent: { xs: 'center', sm: 'right' },
                    alignItems: { xs: 'center', sm: 'flex-start' }
                }}
                PaperProps={{
                    sx: {
                        borderRadius: { xs: '0px', sm: '20px 0 0 20px' },
                        overflow: 'hidden',
                        width: { xs: '100vw', sm: '460px' },
                        height: '100vh',
                        maxHeight: '100vh',
                        margin: 0,
                        backgroundColor: '#0F172A',
                    }
                }}
            >
                {/* Header */}
                <DialogTitle sx={{ p: 0 }}>
                    <div className="flex items-center justify-between bg-[#111827] px-5 py-4 border-b border-slate-800">
                        <div className="flex items-center gap-2.5">
                            <div className='w-9 h-9 rounded-xl bg-[#5E35B1]/20 text-purple-300 flex items-center justify-center'>
                                <AutoAwesomeIcon fontSize='small' />
                            </div>
                            <div>
                                <p className="text-base font-bold text-white leading-tight">AI Assistant</p>
                                <p className="text-[11px] text-slate-400">Powered by OpenRouter</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleClearChat}
                                className="flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                            >
                                <DeleteOutlineIcon sx={{ fontSize: 15 }} />
                                Clear
                            </button>
                            <button
                                onClick={() => setOpenAi(false)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                                aria-label="Close AI Assistant"
                            >
                                <CloseIcon sx={{ fontSize: 18 }} />
                            </button>
                        </div>
                    </div>
                </DialogTitle>

                {/* Chat Body + Input */}
                <DialogContent
                    sx={{
                        padding: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        backgroundColor: '#0F172A',
                    }}
                >
                    <div className="flex-1 overflow-y-auto p-5 space-y-4">
                        {messages.length === 0 && (
                            <div className='h-full flex flex-col items-center justify-center text-center px-6'>
                                <div className='w-14 h-14 rounded-2xl bg-[#5E35B1]/15 text-purple-300 flex items-center justify-center mb-4'>
                                    <AutoAwesomeIcon fontSize='large' />
                                </div>
                                <h3 className='text-white font-semibold text-base'>How can I help you today?</h3>
                                <p className='text-slate-400 text-xs mt-1.5 leading-relaxed'>
                                    Ask about product descriptions, marketing ideas, or store management.
                                </p>
                            </div>
                        )}

                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                                        msg.role === 'user'
                                            ? 'bg-[#5E35B1] text-white rounded-2xl rounded-tr-sm'
                                            : msg.isError
                                                ? 'bg-red-500/15 text-red-200 border border-red-500/30 rounded-2xl rounded-tl-sm'
                                                : 'bg-slate-800 text-slate-100 border border-slate-700/60 rounded-2xl rounded-tl-sm'
                                    }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800 border border-slate-700/60 text-slate-300 px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm flex items-center gap-2">
                                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Footer */}
                    <div className="p-4 bg-[#111827] border-t border-slate-800">
                        <div className="flex flex-col gap-2.5 bg-slate-800/80 border border-slate-700 rounded-2xl p-2.5">
                            <input
                                placeholder="Ask me anything..."
                                className="w-full px-2.5 py-1.5 text-sm outline-none bg-transparent text-white placeholder-slate-400"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSubmitAI()}
                            />

                            <div className="flex items-center justify-between gap-2">
                                <FormControl size="small" sx={{ minWidth: 180 }}>
                                    <Select
                                        value={model}
                                        onChange={(e) => setModel(e.target.value)}
                                        IconComponent={() => null}
                                        renderValue={() => (
                                            <span className='flex items-center gap-2 text-xs font-semibold text-slate-100'>
                                                <span className='w-2 h-2 rounded-full bg-emerald-400' />
                                                <span>Auto (Free Models)</span>
                                                <span className='text-[9px] text-purple-200 bg-purple-500/25 px-1.5 py-0.5 rounded-full'>
                                                    FREE
                                                </span>
                                            </span>
                                        )}
                                        MenuProps={{
                                            PaperProps: {
                                                sx: {
                                                    mt: 1,
                                                    backgroundColor: '#1E293B',
                                                    color: '#F8FAFC',
                                                    border: '1px solid #334155',
                                                    borderRadius: '12px',
                                                }
                                            }
                                        }}
                                        sx={{
                                            height: '34px',
                                            borderRadius: '10px',
                                            backgroundColor: '#1E293B',
                                            color: '#FFFFFF',
                                            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#334155' },
                                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#7E57C2' },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#A78BFA' },
                                            '& .MuiSelect-select': { py: '6px', px: '10px' },
                                        }}
                                    >
                                        <MenuItem value="openrouter/free">
                                            <span className='flex items-center justify-between w-full text-xs gap-4'>
                                                Auto (Free Models)
                                                <span className='text-[9px] text-purple-300 font-semibold'>FREE</span>
                                            </span>
                                        </MenuItem>
                                    </Select>
                                </FormControl>

                                <button
                                    onClick={handleSubmitAI}
                                    disabled={loading || !prompt.trim()}
                                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#5E35B1] hover:bg-[#4C2899] disabled:opacity-50 disabled:cursor-not-allowed text-white transition cursor-pointer shrink-0"
                                    aria-label="Send message"
                                >
                                    <NorthIcon sx={{ fontSize: 18 }} />
                                </button>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default AiAssistant
