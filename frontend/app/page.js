"use client";
import Link from 'next/link';

export default function Page() {
  return (
    <div className="d-flex align-items-center justify-content-center" style={{minHeight: '80vh'}}>
      <div className="card card-custom p-4" style={{width: 420}}>
        <h3 className="mb-3 text-primary">TODO LIST</h3>
        <p className="text-muted">Sign in or create an account to manage your tasks.</p>
        <div className="d-grid gap-2">
          <Link href="/login" className="btn btn-primary">Login</Link>
          <Link href="/signup" className="btn btn-outline-primary">Create account</Link>
        </div>
      </div>
    </div>
  );
}
