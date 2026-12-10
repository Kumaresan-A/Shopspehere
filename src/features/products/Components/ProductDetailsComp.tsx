const ProductDetailsPage = ({ productId }: { productId: string }) => {
    return (
        <div>
            <h1>Product Details</h1>
            <p>Product ID: {productId}</p>
        </div>
    );
};

export default ProductDetailsPage;