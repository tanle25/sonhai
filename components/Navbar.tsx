'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export default function Navbar({ active }: { active: 'products' | 'sales' | 'settings' }) {
  const router = useRouter()
  const { signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    router.replace('/login')
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="nav-brand-icon">
          <svg viewBox="0 0 20 20">
            <path d="M10 2L2 7v6l8 5 8-5V7L10 2zm0 2.2l6 3.75v4.5L10 16 4 12.45V7.95L10 4.2z"/>
          </svg>
        </div>
        QUẦY BÁN HÀNG
      </div>
      <div className="nav-tabs">
        <button
          className={`nav-tab ${active === 'products' ? 'active' : ''}`}
          onClick={() => router.push('/products')}
        >
          Sản phẩm
        </button>
        <button
          className={`nav-tab ${active === 'sales' ? 'active' : ''}`}
          onClick={() => router.push('/sales')}
        >
          Bán hàng
        </button>
        <button
          className={`nav-tab ${active === 'settings' ? 'active' : ''}`}
          onClick={() => router.push('/settings')}
        >
          Cài đặt
        </button>
      </div>
      <div className="nav-spacer"></div>
      <div className="nav-user">
        <button className="btn btn-ghost btn-sm" onClick={handleSignOut}>
          Đăng xuất
        </button>
      </div>
    </nav>
  )
}
