import React, { useEffect, useState } from 'react'
import DashboardLayout from './dashboardLayout'
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from '@mui/material';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import axios from 'axios';

function UserManagement() {
    const API_URL = import.meta.env.VITE_API_URL;

    const [users, setUsers] = useState([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [newUser, setNewUser] = useState({
        role: 'user',
        firstname: '',
        lastname: '',
        email: '',
        password: ''
    })

    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, [])

    const fetchUsers = async () => {
        try {
            setLoading(true)
            const response = await api.get(`/getUsers`);
            setUsers(response.data.users || []);
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to load users');
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setNewUser({
            ...newUser,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isEdit) {
                const response = await api.put(`/updateUser/${editId}`, newUser);
                toast.success(response.data.message);
            } else {
                const response = await axios.post(`${API_URL}/AddUser`, newUser);
                toast.success(response.data.message);
            }

            fetchUsers();
            handleCloseDialog();
        } catch (error) {
            console.error('Error saving user:', error);
            toast.error(error.response?.data?.message || 'Failed to save user');
        }
    };

    const handleEditUser = (user) => {
        setIsEdit(true);
        setEditId(user._id);
        setOpen(true);

        setNewUser({
            role: user.role,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email
        });
    };

    const handleCloseDialog = () => {
        setOpen(false);
        setIsEdit(false);
        setEditId(null);
        setNewUser({
            role: 'user',
            firstname: '',
            lastname: '',
            email: '',
            password: ''
        });
    };

    const handleDeleteUser = async (id) => {
        try {
            const response = await api.delete(`/deleteUser/${id}`);
            toast.success(response.data.message);
            fetchUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
            toast.error(error.response?.data?.message || 'Failed to delete user');
        }
    };

    return (
        <DashboardLayout>
            {/* Header Card */}
            <div className='bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
                <div>
                    <h1 className='font-bold text-slate-900 text-xl sm:text-2xl'>User Management</h1>
                    <p className='text-sm text-slate-500 mt-0.5'>
                        Manage registered accounts ({users.length} total)
                    </p>
                </div>

                <button
                    onClick={() => setOpen(true)}
                    className='flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl cursor-pointer bg-[#5E35B1] text-white text-sm font-semibold hover:bg-[#4C2899] transition-colors shadow-sm'
                >
                    <AddIcon fontSize='small' />
                    Add User
                </button>
            </div>

            {/* Table Card */}
            {loading ? (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-16 flex flex-col items-center justify-center gap-3'>
                    <CircularProgress size={30} sx={{ color: '#5E35B1' }} />
                    <p className='text-slate-500 text-sm font-medium'>Loading users...</p>
                </div>
            ) : users.length > 0 ? (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden'>
                    <TableContainer sx={{ maxHeight: 540 }}>
                        <Table stickyHeader aria-label="user data table" sx={{ minWidth: 680 }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ backgroundColor: '#F8FAFC', fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        User
                                    </TableCell>
                                    <TableCell sx={{ backgroundColor: '#F8FAFC', fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Email
                                    </TableCell>
                                    <TableCell sx={{ backgroundColor: '#F8FAFC', fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Role
                                    </TableCell>
                                    <TableCell align="right" sx={{ backgroundColor: '#F8FAFC', fontWeight: 600, color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Actions
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {users.map((user) => (
                                    <TableRow
                                        key={user._id}
                                        hover
                                        sx={{ '&:last-child td': { border: 0 } }}
                                    >
                                        <TableCell>
                                            <div className='flex items-center gap-3'>
                                                <div className='w-9 h-9 rounded-full bg-[#F3EEFF] text-[#5E35B1] flex items-center justify-center font-bold text-xs uppercase shrink-0'>
                                                    {user.firstname?.[0]}{user.lastname?.[0]}
                                                </div>
                                                <p className='text-sm font-semibold text-slate-800'>
                                                    {user.firstname} {user.lastname}
                                                </p>
                                            </div>
                                        </TableCell>
                                        <TableCell sx={{ fontSize: '0.875rem', color: '#475569' }}>
                                            {user.email}
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                                                user.role === 'admin'
                                                    ? 'bg-purple-100 text-purple-700'
                                                    : 'bg-slate-100 text-slate-700'
                                            }`}>
                                                {user.role}
                                            </span>
                                        </TableCell>
                                        <TableCell align="right">
                                            <div className='inline-flex items-center gap-2'>
                                                <button
                                                    className='p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer'
                                                    onClick={() => handleEditUser(user)}
                                                    title="Edit user"
                                                >
                                                    <EditSquareIcon sx={{ fontSize: 18 }} />
                                                </button>
                                                <button
                                                    className='p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors cursor-pointer'
                                                    onClick={() => handleDeleteUser(user._id)}
                                                    title="Delete user"
                                                >
                                                    <DeleteIcon sx={{ fontSize: 18 }} />
                                                </button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            ) : (
                <div className='mt-6 bg-white rounded-2xl border border-slate-200 p-14 text-center'>
                    <h2 className='text-base font-semibold text-slate-800'>No users found</h2>
                    <p className='text-sm text-slate-500 mt-1'>Add your first user to get started.</p>
                </div>
            )}

            {/* Add / Edit User Dialog */}
            <Dialog
                open={open}
                onClose={handleCloseDialog}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    sx: {
                        borderRadius: '16px',
                        width: '100%',
                        m: { xs: 2, sm: 3 },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        fontWeight: 700,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        px: 3,
                        pt: 3,
                        pb: 1.5,
                        borderBottom: '1px solid #F1F5F9',
                        color: '#0F172A'
                    }}
                >
                    {editId ? 'Edit User' : 'Add User'}
                    <IconButton onClick={handleCloseDialog} size="small">
                        <CloseIcon fontSize='small' />
                    </IconButton>
                </DialogTitle>

                <form onSubmit={handleSubmit}>
                    <DialogContent sx={{ px: 3, py: 3 }}>
                        <div className='space-y-4'>
                            <div>
                                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600, display: 'block', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Personal Information
                                </Typography>
                                <Box className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                    <TextField
                                        required
                                        name="firstname"
                                        value={newUser.firstname}
                                        label="First Name"
                                        type="text"
                                        fullWidth
                                        size="small"
                                        onChange={handleChange}
                                    />
                                    <TextField
                                        required
                                        name="lastname"
                                        value={newUser.lastname}
                                        label="Last Name"
                                        type="text"
                                        fullWidth
                                        size="small"
                                        onChange={handleChange}
                                    />
                                </Box>
                            </div>

                            <div>
                                <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600, display: 'block', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Account Details
                                </Typography>
                                <TextField
                                    required
                                    name="email"
                                    value={newUser.email}
                                    label="Email Address"
                                    type="email"
                                    fullWidth
                                    size="small"
                                    onChange={handleChange}
                                />
                                {!editId && (
                                    <TextField
                                        required
                                        name="password"
                                        value={newUser.password}
                                        label="Password"
                                        type="password"
                                        fullWidth
                                        size="small"
                                        sx={{ mt: 2 }}
                                        onChange={handleChange}
                                    />
                                )}
                            </div>
                        </div>
                    </DialogContent>

                    <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1.5 }}>
                        <Button
                            variant="outlined"
                            onClick={handleCloseDialog}
                            sx={{
                                borderRadius: '10px',
                                textTransform: 'none',
                                fontWeight: 600,
                                borderColor: '#CBD5E1',
                                color: '#475569'
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            sx={{
                                borderRadius: '10px',
                                textTransform: 'none',
                                fontWeight: 600,
                                backgroundColor: '#5E35B1',
                                '&:hover': { backgroundColor: '#4C2899' }
                            }}
                        >
                            {editId ? 'Update User' : 'Add User'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>

            <ToastContainer />
        </DashboardLayout>
    )
}

export default UserManagement
