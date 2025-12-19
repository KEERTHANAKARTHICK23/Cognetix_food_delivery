import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';

const ProductScreen = () => {
    const { id: productId } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

    const [qty, setQty] = useState(1);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    return (
        <div className="container mx-auto px-4 py-6">
            <Link className='btn btn-light my-3 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300' to='/'>
                Go Back
            </Link>

            {isLoading ? (
                <h2 className="text-center text-xl mt-10">Loading...</h2>
            ) : error ? (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mt-4" role="alert">
                    <strong className="font-bold">Error!</strong>
                    <span className="block sm:inline"> {error?.data?.message || error.error}</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    <div className="md:col-span-1">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-auto rounded-lg shadow-lg object-cover"
                        />
                    </div>

                    <div className="md:col-span-1 space-y-4">
                        <div className="border-b pb-4">
                            <h3 className="text-3xl font-bold text-gray-900">{product.name}</h3>
                        </div>

                        <div className="border-b py-2 text-yellow-500 font-semibold flex items-center">
                            Rating: {product.rating} stars ({product.numReviews} reviews)
                        </div>

                        <div className="border-b py-2 text-2xl font-bold text-gray-800">
                            Price: ${product.price}
                        </div>

                        <div className="border-b py-4 text-gray-600">
                            Description: {product.description}
                        </div>

                        <div className="card border rounded-lg shadow-sm p-4">
                            <div className="flex justify-between items-center border-b pb-2 mb-2">
                                <span className="text-gray-700 font-semibold">Price:</span>
                                <span className="text-gray-900 font-bold">${product.price}</span>
                            </div>
                            <div className="flex justify-between items-center border-b pb-2 mb-2">
                                <span className="text-gray-700 font-semibold">Status:</span>
                                <span className={product.countInStock > 0 ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                    {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                                </span>
                            </div>

                            {product.countInStock > 0 && (
                                <div className="flex justify-between items-center border-b pb-2 mb-2">
                                    <span className="text-gray-700 font-semibold">Qty:</span>
                                    <select
                                        className="form-select block w-20 mt-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 border p-1"
                                        value={qty}
                                        onChange={(e) => setQty(Number(e.target.value))}
                                    >
                                        {[...Array(product.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <button
                                className={`w-full text-white font-bold py-2 px-4 rounded mt-4 ${product.countInStock === 0
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-black hover:bg-gray-800'
                                    }`}
                                disabled={product.countInStock === 0}
                                onClick={addToCartHandler}
                            >
                                Add To Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductScreen;
