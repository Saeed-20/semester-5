import { Link } from 'react-router-dom';
export default function NotFound() {
  return <main><h2>404 - Page Not Found</h2><p>That page does not exist.</p><Link to="/">Back to Home</Link></main>;
}
