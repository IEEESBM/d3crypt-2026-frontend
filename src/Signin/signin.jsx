import React, { useContext, useState } from 'react';
import '../Signin/signin.css';
import MobileNav from '../MobileNav/MobileNav.jsx';
import logo from '../assets/logo.svg';
import { Link, useNavigate } from "react-router-dom";
import { AppContent } from '../context/AppContext.jsx';
import axios from 'axios';

const Signin = () => {
    const { backendUrl, setIsLoggedin , getUserData} = useContext(AppContent);
    const navigate = useNavigate();

    const [state, setState] = useState('Sign Up');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setError('');

        try {
            axios.defaults.withCredentials = true;

            if (state === 'Sign Up') {
                const { data } = await axios.post(backendUrl + '/api/auth/register', {
                    name,
                    email,
                    password
                });

                if (data.success) {
                    setIsLoggedin(true);
                    getUserData();
                    navigate('/');
                } else {
                    setError(data.message || 'Registration failed');
                }
            } else {
                const { data } = await axios.post(backendUrl + '/api/auth/login', {
                    email,
                    password
                });

                if (data.success) {
                    setIsLoggedin(true);
                    getUserData();
                    navigate('/');
                } else {
                    setError(data.message || 'Login failed');
                }
            }
        } catch (error) {
            if (error.response) {
                setError(error.response.data.message || 'Authentication failed');
            } else if (error.request) {
                setError('No response from server. Please check your connection.');
            } else {
                setError('An error occurred. Please try again.');
            }
        }
    };

    return (
        <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400'>
            <div className='bg-slate-900 p-12 rounded-lg shadow-xl w-full sm:w-[550px] text-indigo-300 text-lg'>
                <h2 className="text-4xl font-bold text-white text-center mb-6">
                    {state === 'Sign Up' ? 'Create Account' : 'Login!'}
                </h2>
                <p className='text-center text-lg mb-8'>
                    {state === 'Sign Up' ? 'Create your Account' : 'Login to your Account!'}
                </p>

                {/*Display Error Message */}

                {error && (
                    <div className="mb-6 p-4 rounded-lg bg-red-500/10 text-red-500 text-base text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={onSubmitHandler}>
                    {state === 'Sign Up' && (
                        <div className='mb-6 flex items-center gap-3 w-full px-6 py-4 rounded-full bg-[#333A5C]'>
                            <input
                                onChange={e => setName(e.target.value)}
                                value={name}
                                className='bg-transparent outline-none w-full text-lg'
                                type="text"
                                placeholder="Full Name"
                                required
                            />
                        </div>
                    )}

                    <div className='mb-6 flex items-center gap-3 w-full px-6 py-4 rounded-full bg-[#333A5C]'>
                        <input
                            onChange={e => setEmail(e.target.value)}
                            value={email}
                            className='bg-transparent outline-none w-full text-lg'
                            type="email"
                            placeholder="Email ID"
                            required
                        />
                    </div>

                    <div className='mb-6 flex items-center gap-3 w-full px-6 py-4 rounded-full bg-[#333A5C]'>
                        <input
                            onChange={e => setPassword(e.target.value)}
                            value={password}
                            className='bg-transparent outline-none w-full text-lg'
                            type="password"
                            placeholder="Password"
                            required
                        />
                    </div>

                    <Link to={"/reset-password"}>
                        <p className='mb-6 text-indigo-500 cursor-pointer text-lg hover:text-indigo-400'>
                            Forgot Password?
                        </p>
                    </Link>
                    
                    <button className='w-full py-4 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 text-white font-medium text-lg hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200'>
                        {state}
                    </button>
                </form>

                {state === 'Sign Up' ? (
                    <p className='text-gray-400 text-center text-lg mt-6'>
                        Already have an account?{' '}
                        <span onClick={() => setState('Login')} className='text-blue-400 cursor-pointer underline hover:text-blue-300'>
                            Login Here
                        </span>
                    </p>
                ) : (
                    <p className='text-gray-400 text-center text-lg mt-6'>
                        Don't have an account?{' '}
                        <span onClick={() => setState('Sign Up')} className='text-blue-400 cursor-pointer underline hover:text-blue-300'>
                            Sign Up
                        </span>
                    </p>
                )}
            </div>
        </div>
    );
};

export default Signin;