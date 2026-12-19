import React,{createContext,useContext,useEffect,useState} from 'react';
import api from '../services/api';
const Context=createContext(null);
export const useAuth=()=>useContext(Context);
export function AuthProvider({children}){
 const [token,setToken]=useState(()=>localStorage.getItem('xblog_token'));
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('xblog_user')||'null')}catch{return null}});
 const [ready,setReady]=useState(false);
 function save(payload){localStorage.setItem('xblog_token',payload.token);localStorage.setItem('xblog_user',JSON.stringify(payload.user));setToken(payload.token);setUser(payload.user);}
 function logout(){localStorage.removeItem('xblog_token');localStorage.removeItem('xblog_user');setToken(null);setUser(null);}
 useEffect(()=>{let active=true;
  if(!token){setUser(null);setReady(true);return;}
  api.get('/users/me').then(({data})=>{if(active){setUser(old=>{const next={...old,...data,id:data._id};localStorage.setItem('xblog_user',JSON.stringify(next));return next;});}}).catch(()=>{if(active)logout();}).finally(()=>{if(active)setReady(true)});
  return()=>{active=false};
 },[token]);
 return <Context.Provider value={{user,token,ready,save,logout,setUser}}>{children}</Context.Provider>;
}
