import { useParams } from 'react-router-dom';
import ProductDetailsComponent from '../Components/ProductDetailsComp';

const ProductDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    if (!id) {
        return <div>Product not found</div>;
    }
    return <ProductDetailsComponent productId={id} />;
};

export default ProductDetailsPage;