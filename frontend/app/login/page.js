"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handle = async(e) => {
    e.preventDefault();
    try {
      const BACK = process.env.NEXT_PUBLIC_BACKEND_URL;
      const resp = await axios.post(`${BACK}/api/auth/login`, { username, password });
      const payload = { token: resp.data.accessToken, user: resp.data };
      console.log('pa', JSON.stringify(payload));
      
      localStorage.setItem('auth', JSON.stringify(payload));
      router.push('/dashboard');
    } catch (err) {
      setError(err?.message || 'Login failed');
    }
  }

  return (
    <div className="d-flex align-items-center justify-content-center" style={{minHeight: '80vh'}}>
      <div className="card card-custom p-4" style={{width:420}}>
        <h4 className="mb-3 text-primary">Login</h4>
        <form onSubmit={handle}>
          <div className="mb-2">
            <label className="form-label">Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="form-control" />
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <button className="btn btn-primary">Login</button>
            <a href="/signup" className="small">Create account</a>
          </div>
        </form>
        {error && <div className="mt-3 text-danger">{error}</div>}
      </div>
    </div>
  );
}
