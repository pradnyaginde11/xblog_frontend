import React from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function Navbar(){const {user,logout}=useAuth();const nav=useNavigate();return <nav className="nav"><Link className="brand" to="/">Blog App</Link><div className="links"><Link to="/">Home</Link>{user&&<><Link to="/profile">Profile</Link><Link to="/dashboard">Dashboard</Link>{user.role==='admin'&&<Link to="/admin">Admin</Link>}</>}<Link to="/login">Login</Link><Link to="/signup">Signup</Link>{user&&<button type="button" className="linkbtn" onClick={()=>{logout();nav('/')}}>Logout</button>}</div></nav>}
