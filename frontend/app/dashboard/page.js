"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

function getAuth() {
  try { return JSON.parse(localStorage.getItem('auth')||'null'); } catch { return null; }
}

export default function Dashboard() {
  const router = useRouter();
  const [auth, setAuth] = useState(null);
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(parseInt(process.env.NEXT_PUBLIC_COUNTDOWN_SECONDS||'60', 10));
  const idleMinutes = parseInt(process.env.NEXT_PUBLIC_IDLE_MINUTES||'10', 10);

  useEffect(() => {
    const a = getAuth();
    console.log(auth, 'auth===>');
    
    if (!a?.token) { router.push('/login'); return; }
    setAuth(a);
    fetchTodos(a);
    setupIdleTimer();
  }, []);

  const fetchTodos = async(a) => {
    try {
      const BACK = process.env.NEXT_PUBLIC_BACKEND_URL;
      const resp = await axios.get(`${BACK}/api/todos/user/${a.user.id}`, { headers: { Authorization: `Bearer ${a.token}` } });
      setTodos(resp.data.todos || []);
    } catch (err) { console.error(err); }
  }

  const addTodo = async(e) => {
    e.preventDefault();
    if (!newTodo) return;
    try {
      const BACK = process.env.NEXT_PUBLIC_BACKEND_URL;
      const resp = await axios.post(`${BACK}/api/todos/add`, { todo: newTodo, completed: false, userId: auth.user.id }, { headers: { Authorization: `Bearer ${auth.token}` } });
      setTodos(prev => [resp.data, ...prev]);
      setNewTodo('');
    } catch (err) { console.error(err); }
  }

  const delTodo = async(id) => {
    try {
      const BACK = process.env.NEXT_PUBLIC_BACKEND_URL;
      await axios.delete(`${BACK}/api/todos/${id}`, { headers: { Authorization: `Bearer ${auth.token}` } });
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) { console.error(err); }
  }

  const toggle = async(t) => {
    try {
      const BACK = process.env.NEXT_PUBLIC_BACKEND_URL;
      const resp = await axios.put(`${BACK}/api/todos/${t.id}`, { completed: !t.completed }, { headers: { Authorization: `Bearer ${auth.token}` } });
      setTodos(prev => prev.map(x => x.id===t.id?resp.data:x));
    } catch (err) { console.error(err); }
  }

  const logout = () => {
    localStorage.removeItem('auth');
    router.push('/login');
  }

  // idle timer
  const setupIdleTimer = () => {
    let idleTimeout, countdownInterval;
    const warningMs = idleMinutes * 60 * 1000;
    const countdownMs = parseInt(process.env.NEXT_PUBLIC_COUNTDOWN_SECONDS||'60', 10) * 1000;

    const reset = () => {
      clearTimeout(idleTimeout);
      clearInterval(countdownInterval);
      setShowWarning(false);
      setCountdown(countdownMs/1000);
      idleTimeout = setTimeout(() => {
        setShowWarning(true);
        let sec = countdownMs/1000;
        setCountdown(sec);
        countdownInterval = setInterval(() => {
          sec -= 1;
          setCountdown(sec);
          if (sec<=0) { clearInterval(countdownInterval); logout(); }
        }, 1000);
      }, warningMs);
    };

    ['mousemove','mousedown','keydown','scroll','touchstart'].forEach(e => window.addEventListener(e, reset));
    reset();
  }

  return (
    <div>
      <nav className="navbar navbar-light bg-white mb-4 rounded shadow-sm p-3">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1 text-primary">TaskFlow</span>
          <div className="d-flex align-items-center gap-2">
            <div className="me-3 text-muted small">{auth?.user?.firstName} {auth?.user?.lastName}</div>
            <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="card card-custom p-4 mb-4">
        <form onSubmit={addTodo} className="d-flex gap-2">
          <input value={newTodo} onChange={e=>setNewTodo(e.target.value)} className="form-control" placeholder="Add new task..." />
          <button className="btn btn-primary">Add</button>
        </form>
      </div>

      <div className="card card-custom p-3">
        {todos.length===0 ? <div className="text-muted">No tasks yet</div> : todos.map(t => (
          <div key={t.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <div>
              <div className={t.completed ? 'text-muted text-decoration-line-through' : 'fw-semibold'}>{t.todo}</div>
              <div className="small text-muted">ID: {t.id}</div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-sm btn-success" onClick={()=>toggle(t)}>{t.completed ? 'Undo' : 'Done'}</button>
              <button className="btn btn-sm btn-danger" onClick={()=>delTodo(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showWarning && (
        <div className="modal fade show" style={{display:'block', background:'rgba(0,0,0,0.4)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Session Timeout</h5>
              </div>
              <div className="modal-body">
                <p className="mb-2">You will be logged out in <strong>{countdown}</strong> seconds due to inactivity.</p>
                <div className="d-flex justify-content-end gap-2">
                  <button className="btn btn-outline-secondary" onClick={()=>{ setShowWarning(false); }}>Stay Logged In</button>
                  <button className="btn btn-danger" onClick={logout}>Logout</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
