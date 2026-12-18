'use strict';
// Activity 1: dynamic list with ONE delegated listener
const topicList = document.getElementById('topicList');
document.getElementById('addTopic').addEventListener('click', () => {
  const input = document.getElementById('topicInput');
  const text = input.value.trim(); if (!text) return;
  const li = document.createElement('li');
  const span = document.createElement('span'); span.textContent = text;
  const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = 'Remove'; btn.dataset.remove = '1';
  li.append(span, ' ', btn); topicList.appendChild(li); input.value = '';
});
topicList.addEventListener('click', (e) => { if (e.target.dataset.remove) e.target.closest('li').remove(); });

// Activity 2: regex validation + text processing
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const strongRe = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
document.getElementById('regexInput').addEventListener('input', (e) => {
  const v = e.target.value.trim();
  document.getElementById('regexResult').textContent =
    v === '' ? '' : emailRe.test(v) ? 'Valid email format.' : 'Not a valid email yet.';
});

// Activity 3 + Lab Task 1: workshop form validation and safe review list
const reviewList = document.getElementById('reviewList');
reviewList.addEventListener('click', (e) => { if (e.target.dataset.remove) e.target.closest('li').remove(); });
document.getElementById('workshopForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  const errors = {};
  if (!data.name.trim()) errors.name = 'Name is required.';
  if (!emailRe.test(data.email.trim())) errors.email = 'Enter a valid email.';
  if (!strongRe.test(data.password)) errors.password = 'At least 8 characters with a letter and a number.';
  if (data.confirm !== data.password) errors.confirm = 'Passwords do not match.';
  document.querySelectorAll('.error').forEach((el) => { el.textContent = errors[el.dataset.for] || ''; });
  const status = document.getElementById('formStatus');
  if (Object.keys(errors).length) { status.textContent = 'Please fix the errors above.'; status.className = 'error'; return; }
  const tags = data.tags.split(/[,;]/).map((t) => t.trim()).filter(Boolean);
  const entry = { name: data.name.trim(), email: data.email.trim(), programme: data.programme, tags };
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = `${entry.name} (${entry.programme}) - ${entry.email} - tags: ${tags.join(', ') || 'none'}`;
  const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = 'Remove'; btn.dataset.remove = '1';
  li.append(span, ' ', btn); reviewList.appendChild(li);
  status.textContent = 'Registered. Passwords were not stored or displayed.'; status.className = 'ok';
  form.reset();
});

// Activity 4: promise sequencing + concurrent work
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
(async () => {
  const first = await delay(200, 'Step 1 done');
  const [a, b] = await Promise.all([delay(150, 'parallel A'), delay(250, 'parallel B')]);
  document.getElementById('promiseOut').textContent = `${first} -> ${a} + ${b} (concurrent) -> sequence complete.`;
})();

// Activity 5 + Lab Task 2: fetch courses + settings concurrently, distinct error handling
const courseStatus = document.getElementById('courseStatus');
const postBtn = document.getElementById('postBtn');
async function loadJson(url) {
  let res;
  try { res = await fetch(url); }
  catch { throw new Error(`Network failure while loading ${url}. Check your connection/server and retry.`); }
  if (!res.ok) throw new Error(`HTTP ${res.status} while loading ${url}.`);
  try { return await res.json(); }
  catch { throw new Error(`Invalid JSON returned by ${url}.`); }
}
(async () => {
  try {
    const [courses, settings] = await Promise.all([loadJson('courses.json'), loadJson('settings.json')]);
    const ul = document.getElementById('courseList');
    courses.forEach((c) => { const li = document.createElement('li'); li.textContent = `${c.code} - ${c.title}`; ul.appendChild(li); });
    postBtn.disabled = !settings.registrationOpen;
    courseStatus.textContent = settings.registrationOpen ? 'Registration is open.' : 'Registration is closed (settings flag).';
    courseStatus.className = 'ok';
  } catch (err) {
    courseStatus.textContent = err.message + ' Recovery: serve this folder over http (not file://) and reload.';
    courseStatus.className = 'error';
  }
})();
postBtn.addEventListener('click', async () => {
  const status = document.getElementById('postStatus');
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Course registration', body: 'CSC336', userId: 1 })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    status.textContent = `POST succeeded, server returned id ${json.id}.`; status.className = 'ok';
  } catch (err) { status.textContent = 'POST failed: ' + err.message; status.className = 'error'; }
});
