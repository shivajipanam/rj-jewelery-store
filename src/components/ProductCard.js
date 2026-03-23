import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className='rg-product-card'>
      <Link to={'/product/' + product.id} style={{ textDecoration: 'none' }}>
        <div className='rg-product-img-wrap'>
          <img src={product.images[0]} alt={product.name} loading='lazy' />
          {product.badge && (
            <span className={'rg-badge' + (product.badge === 'Sale' ? ' sale' : '')}>
              {product.badge}
            </span>
          )}
        </div>
      </Link>
      <div className='rg-product-body'>
        <Link to={'/product/' + product.id} className='rg-product-name'>{product.name}</Link>
        <div className='rg-product-price'>
          <span className='rg-price-current'>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className='rg-price-original'>{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <button
          className='btn-gold mt-3 w-100'
          style={{ fontSize: '0.75rem', padding: '9px 0' }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
