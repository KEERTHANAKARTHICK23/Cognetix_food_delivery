import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../slices/authSlice';
import FormContainer from '../components/FormContainer';
import axios from 'axios';
import { toast } from 'react-toastify';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [navigate, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            // Direct axios call to satisfy plan requirements while keeping it simple.
            // Ideally should be in an API slice or thunk.
            const { data } = await axios.post('/api/users/login', { email, password });
            dispatch(setCredentials({ ...data }));
            navigate('/');
        } catch (err) {
            toast.error(err?.response?.data?.message || err.error);
        }
    };

    return (
        <FormContainer>
            <h1 className="text-2xl font-bold mb-4">Sign In</h1>
            <form onSubmit={submitHandler}>
                <div className="mb-4">
                    <label className="block text-gray-700">Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    ></input>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Password</label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    ></input>
                </div>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Sign In
                </button>
            </form>

            <div className="mt-4">
                New Customer? <Link to="/register" className="text-blue-500">Register</Link>
            </div>
        </FormContainer>
    );
};

export default LoginScreen;
