import { useProducts } from '../hooks/useProducts';
import ProductCard from '../Components/ProductCard';

const ProductPages = () => {
    const { data, isPending, isError, error } = useProducts({ limit: 10 });

    if (isPending) return <div>Loading...</div>;
    if (isError) return <div>Error: {error.message}</div>;

    return (
        <div>
            <h1>Products</h1>
            <div>
                {data?.products?.map((product) => {
                    return <ProductCard key={product.id} product={product} />
                })}
            </div>
        </div>
    );
};

export default ProductPages;