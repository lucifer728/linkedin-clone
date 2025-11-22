import React, { useState, useEffect } from 'react';
import API from '../api';

export default function Feed(){
  const [posts, setPosts] = useState([]);
  const fetchPosts = async ()=> {
    try{
      const res = await API.get('/posts');
      setPosts(res.data);
    }catch(err){
      console.error(err);
    }
  };
  useEffect(()=> {
    fetchPosts();
    window.addEventListener('new-post', fetchPosts);
    return ()=> window.removeEventListener('new-post', fetchPosts);
  }, []);
  return (
    <div className='feed'>
      <h3>Feed</h3>
      {posts.length===0 ? <p>No posts yet.</p> : posts.map(p=>(
        <div className='post' key={p._id}>
          <div className='post-head'>
            <strong>{p.authorName}</strong>
            <small>{new Date(p.createdAt).toLocaleString()}</small>
          </div>
          <div className='post-body'>{p.text}</div>
        </div>
      ))}
    </div>
  );
}
