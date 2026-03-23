import { CATEGORIES } from '../data/products';
export default function CategoryFilter({ active, onChange }) {
  return (
    <div className='rg-category-filter'>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          className={'rg-cat-btn' + (active === cat.id ? ' active' : '')}
          onClick={() => onChange(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
