import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProductCard from './components/ProductCard.jsx';
import Card from './components/Card.jsx';
import SearchBar from './components/SearchBar.jsx';
import StudentList from './components/StudentList.jsx';

const catalogue = [
  { id: 1, name: 'Headphones', price: 4999, inStock: true },
  { id: 2, name: 'Mechanical Keyboard', price: 8999, inStock: false },
  { id: 3, name: 'USB-C Hub', price: 2499, inStock: true }
];

export default function App() {
  // Activity 3: controlled form adding products
  const [products, setProducts] = useState(['Headphones', 'Keyboard']);
  const [name, setName] = useState('');
  function addProduct(e) {
    e.preventDefault();
    const value = name.trim(); if (!value) return;
    setProducts((prev) => [...prev, value]); setName('');
  }

  // Lab Tasks 1-2: student list with search, add and remove
  const [students, setStudents] = useState([
    { id: 1, name: 'Ayesha Khan', program: 'BS AI' },
    { id: 2, name: 'Bilal Ahmed', program: 'BS CS' },
    { id: 3, name: 'Fatima Noor', program: 'BS AI' }
  ]);
  const [query, setQuery] = useState('');
  const [studentName, setStudentName] = useState('');
  const visible = students.filter((s) => s.name.toLowerCase().includes(query.trim().toLowerCase()));
  function addStudent(e) {
    e.preventDefault();
    const value = studentName.trim(); if (!value) return;
    setStudents((prev) => [...prev, { id: Date.now(), name: value, program: 'BS AI' }]);
    setStudentName('');
  }
  const removeStudent = (id) => setStudents((prev) => prev.filter((s) => s.id !== id));

  return (
    <>
      <Header />
      <main>
        <p>React components lab: composition, props, lists and controlled forms.</p>

        <h2>Products (Activity 2)</h2>
        {catalogue.map((item) => (
          <ProductCard key={item.id} name={item.name} price={item.price} inStock={item.inStock} />
        ))}

        <h2>Add a Product (Activity 3)</h2>
        <form onSubmit={addProduct}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" />
          <button type="submit">Add</button>
        </form>
        <ul>{products.map((p, i) => <li key={i}>{p}</li>)}</ul>

        <h2>Student List (Lab Tasks 1-2)</h2>
        <SearchBar value={query} onChange={setQuery} />
        <StudentList students={visible} onRemove={removeStudent} />
        <form onSubmit={addStudent}>
          <input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="New student name" />
          <button type="submit">Add Student</button>
        </form>

        <h2>Card Component (Lab Task 3)</h2>
        <Card title="With a Title"><p>This card received a title prop and children.</p></Card>
        <Card><p>This card uses the default title.</p></Card>
      </main>
      <Footer />
    </>
  );
}
