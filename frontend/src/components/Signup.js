import React, { useState } from 'react';
import API from '../api';

export default function Signup({ onSignup }){
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const handle = e => setForm({...form, [e.target.name]: e.target.value});
  const submit = async e => {
    e.preventDefault();
    try{
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      onSignup(res.data.user);
    }catch(err){
      setMsg(err.response?.data?.msg || 'Error');
    }
  };
  return (
    <div className='card'>
      <h3>Signup</h3>
      <form onSubmit={submit}>
        <input name='name' placeholder='Name' value={form.name} onChange={handle} required />
        <input name='email' type='email' placeholder='Email' value={form.email} onChange={handle} required />
        <input name='password' type='password' placeholder='Password' value={form.password} onChange={handle} required />
        <button type='submit'>Register</button>
        <div className='msg'>{msg}</div>
      </form>
    </div>
  );
}
