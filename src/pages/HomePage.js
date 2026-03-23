import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

const CATS = [{label:'Rings',slug:'rings'},{label:'Earrings & Tops',slug:'earrings'},{label:'Pendants',slug:'pendants'}];
const TRUST = [{icon:'✦',title:'BIS Hallmarked',sub:'Certified 18K & 22K gold'},{icon:'✦',title:'Free Shipping',sub:'On all orders above ₹5,000'},{icon:'✦',title:'Easy Returns',sub:'7-day hassle-free returns'},{icon:'✦',title:'Custom Orders',sub:'Bespoke pieces on request'}];

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 4);
  return (
    <>
      <section className='rg-hero'>
        <h1>Fine Jewellery,<br /><span>Crafted with Love</span></h1>
        <p>Handcrafted diamond and gold jewellery from the heart of Hyderabad.</p>
        <Link to='/shop' className='btn-gold'>Explore Collection</Link>
      </section>
      <section style={{ background: '#faf8f3', padding: '50px 2rem' }}>
        <div className='container'>
          <div className='row g-3 justify-content-center'>
            {CATS.map((cat) => (
              <div key={cat.slug} className='col-6 col-md-4'>
                <Link to={'/shop?cat=' + cat.slug} style={{textDecoration:'none'}}>
                  <div style={{background:'#fff',border:'1px solid #e8e0d0',padding:'30px 20px',textAlign:'center',fontFamily:'Raleway,sans-serif',fontWeight:600,color:'#1a1a1a',fontSize:'0.9rem',textTransform:'uppercase'}}>
                    {cat.label}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='rg-section'>
        <div className='container'>
          <div className='rg-section-title'>
            <h2>Featured Pieces</h2>
            <p>Our most loved designs</p>
            <div className='gold-line'></div>
          </div>
          <div className='row g-4'>
            {featured.map((p) => (
              <div key={p.id} className='col-6 col-md-3'><ProductCard product={p} /></div>
            ))}
          </div>
          <div className='text-center mt-5'>
            <Link to='/shop' className='btn-outline-gold'>View All</Link>
          </div>
        </div>
      </section>
      <section style={{ background: '#111', color: '#fff', padding: '40px 2rem' }}>
        <div className='container'>
          <div className='row text-center g-4'>
            {TRUST.map(({icon,title,sub}) => (
              <div key={title} className='col-6 col-md-3'>
                <div style={{fontSize:'1.4rem',color:'#b8902a'}}>{icon}</div>
                <div style={{fontFamily:'Raleway,sans-serif',fontWeight:700,marginTop:8}}>{title}</div>
                <div style={{fontSize:'0.82rem',color:'#aaa',marginTop:4}}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}