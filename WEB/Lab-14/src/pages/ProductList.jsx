import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api.js';
import Status from '../components/Status.jsx';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    apiFetch('/products')
      .then((data) => { if (!cancelled) { setProducts(data); setStatus('ready'); } })
      .catch((err) => { if (!cancelled) { setError('Could not load products. ' + err.message); setStatus('error'); } });
    return () => { cancelled = true; };
  }, []);
  if (status === 'loading') return <Status state="loading" />;
  if (status === 'error') return <Status state="error" message={error} />;
  return (
    <main><h2>Products</h2>
      {products.length === 0 ? <p>No products yet. Add one from the Add Product page.</p> : (
        <ul>{products.map((prod) => (
          <li key={prod._id}><Link to={`/products/${prod._id}`}>{prod.name}</Link> - PKR {prod.price}</li>
        ))}</ul>)}
    </main>
  );
}
