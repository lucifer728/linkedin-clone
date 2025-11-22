import React, { useState } from 'react';
import API from '../api';

export default function CreatePost(){
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');
  const submit = async e => {
    e.preventDefault();
    try{
      await API.post('/posts', { text });
      setText('');
      window.dispatchEvent(new Event('new-post')); // notify feed to refresh
    }catch(err){
      setMsg(err.response?.data?.msg || 'Error');
    }
  };
  return (
    <div className='card'>
      <h3>Create Post</h3>
      <form onSubmit={submit}>
        <textarea placeholder='What do you want to share?' value={text} onChange={e=>setText(e.target.value)} required />
        <button type='submit'>Post</button>
        <div className='msg'>{msg}</div>
      </form>
    </div>
  );
}
