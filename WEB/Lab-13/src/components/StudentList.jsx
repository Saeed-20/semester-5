import StudentItem from './StudentItem.jsx';
export default function StudentList({ students, onRemove }) {
  if (!students.length) return <p>No students match your search.</p>;
  return <ul>{students.map((s) => <StudentItem key={s.id} student={s} onRemove={onRemove} />)}</ul>;
}
