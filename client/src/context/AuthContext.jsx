import {createContext,useContext,useEffect,useState} from 'react'; import {api} from '../services/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null); const [loading,setLoading]=useState(true);
 useEffect(()=>{const t=localStorage.getItem('cc_token'); if(!t){setLoading(false);return;} api('/auth/me').then(d=>setUser(d.user)).catch(()=>localStorage.removeItem('cc_token')).finally(()=>setLoading(false));},[]);
 const login=async form=>{const d=await api('/auth/login',{method:'POST',body:JSON.stringify(form)});localStorage.setItem('cc_token',d.token);setUser(d.user);return d.user;};
 const register=async form=>{const d=await api('/auth/register',{method:'POST',body:JSON.stringify(form)});localStorage.setItem('cc_token',d.token);setUser(d.user);return d.user;};
 const logout=()=>{localStorage.removeItem('cc_token');setUser(null)};
 const refresh=async()=>{const d=await api('/auth/me');setUser(d.user);return d.user};
 return <AuthContext.Provider value={{user,loading,login,register,logout,refresh}}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
