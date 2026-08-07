import { useState, memo } from 'react';

const Fifteen = () => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div>
      <h2>Question 15: Live Form Output</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br />
      <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} />
      
      <h3>Live Output:</h3>
      <p>Name: {form.name}</p>
      <p>Email: {form.email}</p>
      <p>Mobile: {form.mobile}</p>
    </div>
  );
};

export default memo(Fifteen);
