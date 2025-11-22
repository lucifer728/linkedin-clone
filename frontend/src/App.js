import React, { useState, useEffect } from 'react';
import Signup from './components/Signup';
import Login from './components/Login';
import CreatePost from './components/CreatePost';
import Feed from './components/Feed';
import './styles/app.css';

function App(){
  const [user, setUser] = useState(()=> {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  const handleLogout = ()=> {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div className='app'>
      <nav className='navbar'>
        <div className='brand'>LinkedIn Clone</div>
        <div className='nav-right'>
          {user ? (
            <>
              <span className='username'>Hi, {user.name}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : null}
        </div>
      </nav>
      <main className='main'>
        {!user ? (
          <div className='auth-forms'>
            <Signup onSignup={setUser} />
            <Login onLogin={setUser} />
          </div>
        ) : (
          <>
            <CreatePost />
            <Feed />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
