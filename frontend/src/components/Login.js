import React, { useState } from 'react';
import API from '../api';

export default function Login({ onLogin }){
  const [form, setForm] = useState({ email: '', password: '' });
  const [msg, setMsg] = useState('');
  const handle = e => setForm({...form, [e.target.name]: e.target.value});
  const submit = async e => {
    e.preventDefault();
    try{
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      onLogin(res.data.user);
    }catch(err){
      setMsg(err.response?.data?.msg || 'Error');
    }
  };
  return (
    <div className='card'>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input name='email' type='email' placeholder='Email' value={form.email} onChange={handle} required />
        <input name='password' type='password' placeholder='Password' value={form.password} onChange={handle} required />
        <button type='submit'>Login</button>
        <div className='msg'>{msg}</div>
      </form>
    </div>
  );
}
