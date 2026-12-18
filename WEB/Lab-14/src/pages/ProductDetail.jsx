import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiFetch } from '../api.js';
import Status from '../components/Status.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', category: '', stock: '' });

  useEffect(() => {
    let cancelled = false;
    apiFetch(`/products/${id}`)
      .then((data) => { if (!cancelled) { setProduct(data); setStatus('ready'); } })
      .catch((err) => { if (!cancelled) { setError(err.message); setStatus('error'); } });
    return () => { cancelled = true; };
  }, [id]);

  if (status === 'loading') return <Status state="loading" />;
  if (status === 'error') return (<main><Status state="error" message={error} /><Link to="/products">Back to list</Link></main>);

  function startEdit() {
    setForm({ name: product.name, price: product.price, category: product.category || '', stock: product.stock ?? 0 });
    setEditing(true);
  }
  async function saveEdit(e) {
    e.preventDefault();
    try {
      const updated = await apiFetch(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ name: form.name, price: Number(form.price), category: form.category, stock: Number(form.stock) })
      });
      setProduct(updated); setEditing(false); setError('');
    } catch (err) { setError(err.message); }
  }
  async function remove() {
    try { await apiFetch(`/products/${id}`, { method: 'DELETE' }); navigate('/products'); }
    catch (err) { setError(err.message + ' (DELETE needs an admin token from Lab 12 login, saved as localStorage token.)'); }
  }

  return (
    <main>
      <h2>{product.name}</h2>
      <p>Price: PKR {product.price}</p>
      <p>Category: {product.category}</p>
      <p>Stock: {product.stock}</p>
      {error && <Status state="error" message={error} />}
      {editing ? (
        <form onSubmit={saveEdit}>
          <label>Name <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
          <label>Price <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label>
          <label>Category <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
          <label>Stock <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <p><button type="button" onClick={startEdit}>Edit</button>
        <button type="button" onClick={remove}>Delete</button></p>
      )}
      <Link to="/products">Back to list</Link>
    </main>
  );
}
