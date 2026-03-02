import React, { useState } from "react";

export default function Login({ onLogin, demo }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onLogin(email, password);
    if (!res.ok) setError(res.message || "ไม่สามารถเข้าสู่ระบบได้");
  };

  const handleDemo = () => {
    const res = onLogin(demo.email, demo.password);
    if (!res.ok) setError(res.message || "ไม่สามารถเข้าสู่ระบบได้");
  };

  return (
    <div className="max-w-md mx-auto bg-opacity-5 neon-border p-6 rounded-lg">
      <h2 className="text-2xl font-display mb-4">เข้าสู่ระบบ</h2>
      <p className="text-sm mb-4">บัญชีทดลอง: <strong>{demo.email}</strong> / <strong>{demo.password}</strong></p>
      <form onSubmit={handleSubmit}>
        <label className="block text-sm mb-1">อีเมล</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full mb-3 p-2 rounded bg-transparent border border-gray-700" />
        <label className="block text-sm mb-1">รหัสผ่าน</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full mb-3 p-2 rounded bg-transparent border border-gray-700" />
        {error && <div className="text-red-400 mb-2">{error}</div>}
        <div className="flex gap-3">
          <button className="btn-cyber" type="submit">เข้าสู่ระบบ</button>
          <button type="button" onClick={handleDemo} className="btn-cyber bg-gradient-to-r from-cyberBtn to-pink-600">บัญชีทดลอง</button>
        </div>
      </form>
    </div>
  );
}
