import { Link, Route, Routes } from 'react-router-dom';
import ProductList from './pages/ProductList.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import AddProduct from './pages/AddProduct.jsx';
import NotFound from './pages/NotFound.jsx';

function Home() {
  return <main><h2>Home</h2><p>Hooks, routing and REST API integration with the Lab 12 backend.</p></main>;
}
export default function App() {
  return (
    <>
      <header><h1>Product App</h1>
        <nav><Link to="/">Home</Link> | <Link to="/products">Products</Link> | <Link to="/products/new">Add Product</Link></nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/new" element={<AddProduct />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
