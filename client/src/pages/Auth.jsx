import {useState} from 'react';
import {Link,useLocation,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {Lock,UserRound} from '../components/Icons';

export function Login(){return <AuthForm mode="login"/>}
export function Register(){return <AuthForm mode="register"/>}

// Keep the client checks aligned with the API checks in authController.js.
const EMAIL_RE = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)*\.[A-Z]{2,}$/i;
const validEmail = value => {
  const email = value.trim();
  const [local] = email.split('@');
  return email.length <= 254 && EMAIL_RE.test(email) && local.length <= 64 && !local.startsWith('.') && !local.endsWith('.') && !local.includes('..') && !email.includes(' ');
};
const validPassword = value => value.length >= 8 && value.length <= 72 && /[a-z]/.test(value) && /[A-Z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9\s]/.test(value) && !/\s/.test(value);

function AuthForm({mode}){
  const isReg=mode==='register';
  const {login,register}=useAuth();
  const nav=useNavigate();
  const loc=useLocation();
  const [form,setForm]=useState({name:'',email:'',password:'',confirm:'',college:'',year:''});
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const update=(key,value)=>setForm(current=>({...current,[key]:value}));
  const submit=async e=>{
    e.preventDefault();
    setError('');
    const email=form.email.trim();
    if(!validEmail(email)) return setError('Enter a valid email address, such as name@gmail.com.');
    if(isReg){
      const name=form.name.trim();
      if(name.length<2 || name.length>60 || !/[A-Za-z]/.test(name)) return setError('Enter a valid full name (2–60 characters).');
      if(!validPassword(form.password)) return setError('Password must be 8–72 characters and include uppercase, lowercase, a number and a special character. Do not use spaces.');
      if(form.password!==form.confirm) return setError('Passwords do not match.');
    } else if(!form.password) return setError('Enter your password.');
    setBusy(true);
    try{
      await (isReg?register({...form,name:form.name.trim(),email}):login({email,password:form.password}));
      nav(loc.state?.from||'/dashboard');
    }catch(err){setError(err.message)}finally{setBusy(false)}
  };
  return <main className="auth-page"><div className="auth-card"><div className="badge">{isReg?'Create your account':'Welcome back'}</div><h1>{isReg?'Start with clarity.':'Continue your career journey.'}</h1><p>{isReg?'Create a workspace to save your career assessment and roadmap.':'Log in to view your saved career assessment and progress.'}</p>{error&&<div className="alert" role="alert">{error}</div>}<form onSubmit={submit} noValidate>
    {isReg&&<>
      <label>Full Name<input value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Your full name" autoComplete="name" minLength={2} maxLength={60} required/></label>
      <div className="form-row"><label>College / University<input value={form.college} onChange={e=>update('college',e.target.value)} placeholder="Optional" maxLength={100}/></label><label>Year<input value={form.year} onChange={e=>update('year',e.target.value)} placeholder="e.g. 3rd Year" maxLength={30}/></label></div>
    </>}
    <label>Email<input type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="you@example.com" autoComplete="email" maxLength={254} required/><small className="auth-hint">Use a complete address, such as name@gmail.com.</small></label>
    <label>Password<input type="password" value={form.password} onChange={e=>update('password',e.target.value)} placeholder={isReg?'At least 8 characters':'Your password'} autoComplete={isReg?'new-password':'current-password'} maxLength={72} required/>{isReg&&<small className="auth-hint">8+ characters, uppercase, lowercase, number and special character.</small>}</label>
    {isReg&&<label>Confirm Password<input type="password" value={form.confirm} onChange={e=>update('confirm',e.target.value)} placeholder="Re-enter your password" autoComplete="new-password" maxLength={72} required/></label>}
    <button className="primary-btn full" disabled={busy}>{busy?'Please wait…':isReg?'Create Account':'Login'} <Lock size={16}/></button>
  </form><div className="auth-switch">{isReg?'Already have an account? ':'Don’t have an account? '}<Link to={isReg?'/login':'/register'}>{isReg?'Login':'Create one'}</Link></div><Link className="back-home" to="/">← Back to home</Link></div><div className="auth-side"><UserRound size={34}/><h2>Career decisions become easier when the path is structured.</h2><p>Explore → Assess → Analyze → Learn → Improve</p></div></main>
}
