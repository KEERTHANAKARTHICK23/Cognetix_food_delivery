import Product from '../components/Product';
import { useGetProductsQuery } from '../slices/productsApiSlice';

const HomeScreen = () => {
    const { data: products, isLoading, error } = useGetProductsQuery();

    return (
        <div className="container mx-auto px-4">
            {isLoading ? (
                <h2>Loading...</h2>
            ) : error ? (
                <div className="text-red-500">{error?.data?.message || error.error}</div>
            ) : (
                <>
                    <h1 className="text-2xl font-bold my-4">Latest Products</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div key={product._id}>
                                <Product product={product} />
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default HomeScreen;
