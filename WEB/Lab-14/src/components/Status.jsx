// Lab Task 3: reusable loading/error/message status
export default function Status({ state, message }) {
  if (state === 'loading') return <p role="status">Loading...</p>;
  if (state === 'error') return <p role="alert" style={{ color: '#b91c1c' }}>{message || 'Something went wrong.'}</p>;
  return message ? <p style={{ color: '#047857' }}>{message}</p> : null;
}
