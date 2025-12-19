import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrash } from 'react-icons/fa';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { cartItems } = cart;

    const addToCartHandler = async (product, qty) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const removeFromCartHandler = async (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    return (
        <div className='container mx-auto px-4 py-8'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='col-span-2'>
                    <h1 className='text-2xl font-bold mb-5'>Shopping Cart</h1>
                    {cartItems.length === 0 ? (
                        <div className='bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4' role='alert'>
                            Your cart is empty <Link to='/' className='underline hover:text-blue-900'>Go Back</Link>
                        </div>
                    ) : (
                        <div className='bg-white shadow rounded-lg overflow-hidden'>
                            <ul className='divide-y divide-gray-200'>
                                {cartItems.map((item) => (
                                    <li key={item._id} className='p-4 flex flex-col sm:flex-row items-center justify-between'>
                                        <div className='flex items-center space-x-4 mb-4 sm:mb-0 w-full sm:w-auto'>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className='w-20 h-20 object-cover rounded'
                                            />
                                            <Link to={`/product/${item._id}`} className='text-lg font-medium text-gray-900 hover:text-indigo-600 truncate max-w-xs'>
                                                {item.name}
                                            </Link>
                                        </div>

                                        <div className='flex items-center justify-between w-full sm:w-auto space-x-6'>
                                            <div className='text-gray-700'>${item.price}</div>

                                            <select
                                                className='form-select rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50'
                                                value={item.qty}
                                                onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                                            >
                                                {[...Array(item.countInStock).keys()].map((x) => (
                                                    <option key={x + 1} value={x + 1}>
                                                        {x + 1}
                                                    </option>
                                                ))}
                                            </select>

                                            <button
                                                type='button'
                                                className='text-red-600 hover:text-red-900'
                                                onClick={() => removeFromCartHandler(item._id)}
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className='col-span-1'>
                    <div className='bg-white shadow rounded-lg p-6'>
                        <h2 className='text-xl font-bold mb-4 border-b pb-2'>
                            Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items
                        </h2>
                        <div className='text-2xl font-bold text-gray-900 mb-6'>
                            ${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                        </div>

                        <button
                            type='button'
                            className={`w-full bg-gray-900 text-white font-bold py-3 px-4 rounded hover:bg-gray-800 transition duration-200 ${cartItems.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            disabled={cartItems.length === 0}
                            onClick={checkoutHandler}
                        >
                            Proceed To Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartScreen;
