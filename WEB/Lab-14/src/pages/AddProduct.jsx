import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api.js';
import Status from '../components/Status.jsx';

export default function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('General');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      await apiFetch('/products', { method: 'POST', body: JSON.stringify({ name, price: Number(price), category }) });
      navigate('/products');
    } catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <main><h2>Add Product</h2>
      {busy && <Status state="loading" />}
      {error && <Status state="error" message={error} />}
      <form onSubmit={submit}>
        <label>Name <input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Price <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required /></label>
        <label>Category <input value={category} onChange={(e) => setCategory(e.target.value)} /></label>
        <button type="submit" disabled={busy}>Create Product</button>
      </form>
    </main>
  );
}
