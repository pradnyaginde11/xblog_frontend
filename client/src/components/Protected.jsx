import React from 'react';import {Navigate} from 'react-router-dom';import {useAuth} from '../context/AuthContext';
export default function Protected({children,admin=false}){const {user,ready}=useAuth();if(!ready)return <p>Checking session...</p>;if(!user)return <Navigate to="/login" replace/>;if(admin&&user.role!=='admin')return <Navigate to="/" replace/>;return children}
