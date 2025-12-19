import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import { FaShoppingCart, FaUser } from 'react-icons/fa';

const Header = () => {
    const { userInfo } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            // Since we haven't implemented backend logout endpoint heavily yet, 
            // we will just clear local state for now or call api if needed.
            // dispatch(logoutApiCall()); 
            dispatch(logout());
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">FoodDelivery</Link>
                <nav>
                    <ul className="flex space-x-4">
                        <li>
                            <Link to="/cart" className="flex items-center">
                                <FaShoppingCart className="mr-1" /> Cart
                            </Link>
                        </li>
                        {userInfo ? (
                            <li className="relative group">
                                <button className="flex items-center focus:outline-none">
                                    <FaUser className="mr-1" /> {userInfo.name}
                                </button>
                                <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg hidden group-hover:block">
                                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-200">Profile</Link>
                                    <button onClick={logoutHandler} className="block w-full text-left px-4 py-2 hover:bg-gray-200">Logout</button>
                                </div>
                            </li>
                        ) : (
                            <li>
                                <Link to="/login" className="flex items-center">
                                    <FaUser className="mr-1" /> Sign In
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
