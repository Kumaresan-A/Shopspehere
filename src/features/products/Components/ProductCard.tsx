import type { IProduct } from '../types/product.types';
import { useCartStore } from '../../cart/store/cart.store';

const ProductCard = ({ product }: { product: IProduct }) => {
    const addToCart = useCartStore((state) => state.addItem);

  return (
    <div>
      <img src={product.thumbnail} alt={product.title} />
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;