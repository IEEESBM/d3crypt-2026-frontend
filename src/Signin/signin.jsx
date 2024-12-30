import React , {useState} from 'react';
import '../Signin/signin.css';
import MobileNav from '../MobileNav/MobileNav.jsx';
import logo from '../assets/logo.svg';
import { Link } from "react-router-dom";

const Signin = () =>{

    const [state, setState] = useState('Sign Up')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    return(
            <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400'>
                <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-md'>
                    <h2 className="text-3xl font-semibold text-white text-center mb-3">
                        {state === 'Sign Up' ? 'Create Account' : 'Login!'}
                    </h2>
                    <p className='text-center text-sm mb-6'>
                        {state === 'Sign Up' ? 'Create your Account' : 'Login to your Account!'}
                    </p>

                    <form>

                        {state === 'Sign Up' && (
                        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
                            <input 
                            onChange = {e => setName(e.target.value)} 
                            value = {name}
                            className='bg-transparent outline-none' type = "text" placeholder="Full Name" required/>
                        </div>
                        )}


                        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
                            <input
                            onChange = {e => setEmail(e.target.value)} 
                            value = {email}
                            className='bg-transparent outline-none' type = "email" placeholder= "Email ID" required/>
                        </div>


                        <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
                            <input
                            onChange = {e => setPassword(e.target.value)} 
                            value = {password}
                            className='bg-transparent outline-none' type = "password" placeholder= "Password" required/>
                        </div>

                        <Link to={"/reset-password"}><p className='mb-4 text-indigo-500 cursor-pointer'>Forgot Password ?</p></Link>
                        <button className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-500 text-white font-medium '>{state}</button>

                    </form>
                    
                    {state === 'Sign Up' ? (
                    <p className='text-gray-400 text-center text-md mt-4'>Already have and account?{' '}
                        <span onClick={() => setState('Login')} className='text-blue-400 cursor-pointer underline'>Login Here</span>
                    </p>
                    ) : (
                    <p className='text-gray-400 text-center text-md mt-4'>Don't have and account?{' '}
                        <span onClick={() => setState('Sign Up')} className='text-blue-400 cursor-pointer underline'>Sign Up</span>
                    </p>
                )}

                </div>
            </div>
    )
}

export default Signin
