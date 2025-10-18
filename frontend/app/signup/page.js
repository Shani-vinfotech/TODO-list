"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [firstName, setFirst] = useState('');
  const [lastName, setLast] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  async function handle(e) {
    e.preventDefault();
    try {
      const BACK = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      await axios.post(`${BACK}/api/auth/signup`, { firstName, lastName, username, password });
      router.push('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  }

  return (
    <div className="d-flex align-items-center justify-content-center" style={{minHeight: '80vh'}}>
      <div className="card card-custom p-4" style={{width:420}}>
        <h4 className="mb-3 text-primary">Create Account</h4>
        <form onSubmit={handle}>
          <div className="mb-2">
            <label className="form-label">First name</label>
            <input value={firstName} onChange={e=>setFirst(e.target.value)} className="form-control" />
          </div>
          <div className="mb-2">
            <label className="form-label">Last name</label>
            <input value={lastName} onChange={e=>setLast(e.target.value)} className="form-control" />
          </div>
          <div className="mb-2">
            <label className="form-label">Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="form-control" />
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <button className="btn btn-primary">Create</button>
            <a href="/login" className="small">Already have an account?</a>
          </div>
        </form>
        {error && <div className="mt-3 text-danger">{error}</div>}
      </div>
    </div>
  );
}
