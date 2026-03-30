'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.replace('/sales')
    })
  }, [supabase, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setErr('Sai tài khoản hoặc mật khẩu.')
      setPassword('')
    } else {
      router.replace('/sales')
    }
  }

  return (
    <div id="page-login" className="page active">
      <div className="login-box">
        <div className="login-logo">
          <svg viewBox="0 0 20 20">
            <path d="M10 2L2 7v6l8 5 8-5V7L10 2zm0 2.2l6 3.75v4.5L10 16 4 12.45V7.95L10 4.2z"/>
          </svg>
        </div>
        <div className="login-title">Quầy Bán Hàng</div>
        <div className="login-sub">Đăng nhập để tiếp tục</div>

        <form onSubmit={handleLogin}>
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@quaybanhang.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="field">
            <label>Mật khẩu</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          <div className={`err-msg ${err ? 'show' : ''}`}>{err}</div>
          <div style={{ marginTop: 20 }}>
            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={loading}
            >
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>
          </div>
        </form>
      </div>

      {/* Toast */}
      <div className="toast" id="toast"></div>
    </div>
  )
}
