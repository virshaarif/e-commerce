import fetch from 'node-fetch';

async function registerAdmin() {
  const res = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123'
    })
  });
  const data = await res.json();
  if (res.ok) {
    console.log('Admin user registered:', data.user);
  } else {
    console.error('Registration failed:', data);
  }
}

registerAdmin(); 