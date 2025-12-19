import { Link } from 'react-router-dom';

const Product = ({ product }) => {
    return (
        <div className='my-3 p-3 rounded bg-white shadow-md hover:shadow-lg transition-shadow duration-300'>
            <Link to={`/product/${product._id}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    className='w-full h-48 object-cover rounded-t'
                />
            </Link>

            <div className='p-4'>
                <Link to={`/product/${product._id}`}>
                    <div className='product-title text-lg font-bold mb-2 text-gray-800 hover:text-orange-500'>
                        {product.name}
                    </div>
                </Link>

                <div className='flex items-center mb-2'>
                    <span className='text-yellow-500 font-bold mr-1'>{product.rating}</span>
                    <span className='text-gray-500 text-sm'>stars</span>
                </div>

                <h3 className='text-xl font-semibold text-gray-900'>${product.price}</h3>
            </div>
        </div>
    );
};

export default Product;
