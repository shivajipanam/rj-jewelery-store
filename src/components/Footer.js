import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className='rg-footer'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-4 mb-4'>
            <div className='rg-footer-logo'>
              <img src='/images/logo.png' alt='RameshGems' />
            </div>
            <p style={{ fontSize: '0.85rem' }}>
              Handcrafted fine jewellery from Hyderabad. Every piece tells a story.
            </p>
          </div>
          <div className='col-md-4 mb-4'>
            <h5>Shop</h5>
            <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2 }}>
              <li><Link to='/shop'>All Products</Link></li>
              <li><Link to='/shop?cat=rings'>Rings</Link></li>
              <li><Link to='/shop?cat=earrings'>Earrings & Tops</Link></li>
              <li><Link to='/shop?cat=pendants'>Pendants</Link></li>
            </ul>
          </div>
          <div className='col-md-4 mb-4'>
            <h5>Contact</h5>
            <p style={{ fontSize: '0.85rem', lineHeight: 2 }}>
              Hyderabad, Telangana<br />
              info@rameshgems.in<br />
              +91 98765 43210
            </p>
          </div>
        </div>
      </div>
      <div className='rg-footer-bottom'>
        &copy; {new Date().getFullYear()} RameshGems. All rights reserved.
      </div>
    </footer>
  );
}
