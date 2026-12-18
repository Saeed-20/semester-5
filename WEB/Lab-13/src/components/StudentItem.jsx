export default function StudentItem({ student, onRemove }) {
  return (
    <li>{student.name} - {student.program}
      <button type="button" onClick={() => onRemove(student.id)}>Remove</button>
    </li>
  );
}
