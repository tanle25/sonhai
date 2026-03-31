'use client'

import { useState, useMemo, useCallback } from 'react'
import { pdf } from '@react-pdf/renderer'
import Navbar from '@/components/Navbar'
import InvoicePDF from '@/components/InvoicePDF'
import { useProducts } from '@/hooks/useProducts'
import { useOrders, useStoreInfo } from '@/hooks/useOrders'
import { fmt } from '@/lib/utils'
import type { CartItem } from '@/lib/supabase/types'

const BILL_DEFAULTS = {
  store_name: 'Quầy Bán Hàng',
  subtext: 'Cà phê & Đồ uống',
  phone: '0909 123 456',
  address: '123 Đường ABC, Quận 1, TP.HCM',
  bank_name: '',
  bank_account_name: '',
  bank_account_number: '',
  invoice_template: 'modern',
}

export default function SalesPage() {
  const { products, loading: loadingProducts } = useProducts()
  const { createOrder } = useOrders()
  const { store } = useStoreInfo()

  const [cart, setCart] = useState<CartItem[]>([])
  const [search, setSearch] = useState('')
  const [ordering, setOrdering] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')

  const info = store || BILL_DEFAULTS

  const toast = (msg: string) => {
    const el = document.getElementById('toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('show')
    setTimeout(() => el.classList.remove('show'), 2000)
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return products.filter(p => p.name.toLowerCase().includes(q) && p.stock > 0)
  }, [products, search])

  const total = useMemo(() =>
    cart.reduce((s, c) => s + c.price * c.qty, 0), [cart])

  const addToCart = useCallback((p: typeof products[0]) => {
    setCart(prev => {
      const ex = prev.find(c => c.id === p.id)
      if (ex) return prev.map(c => c.id === p.id ? { ...c, qty: c.qty + 1 } : c)
      return [...prev, { id: p.id, name: p.name, unit: p.unit, price: p.price, qty: 1 }]
    })
    toast(`Đã thêm: ${p.name}`)
  }, [toast])

  const incrementQty = useCallback((id: string) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: c.qty + 1 } : c))
  }, [])

  const decrementQty = useCallback((id: string) => {
    setCart(prev => {
      const item = prev.find(c => c.id === id)
      if (item && item.qty <= 1) return prev.filter(c => c.id !== id)
      return prev.map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c)
    })
  }, [])

  const changeQty = useCallback((id: string, val: number) => {
    if (val <= 0) { setCart(prev => prev.filter(c => c.id !== id)); return }
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: val } : c))
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(c => c.id !== id))
  }, [])

  const clearCart = () => {
    if (cart.length === 0) return
    if (!confirm('Xoá toàn bộ đơn hàng?')) return
    setCart([])
  }

  const handleOrder = async () => {
    if (cart.length === 0) {
      toast('Chưa có sản phẩm trong đơn!')
      return
    }

    setOrdering(true)
    try {
      const customer = {
        name: customerName.trim(),
        phone: customerPhone.trim(),
        address: customerAddress.trim(),
      }

      const { data, error } = await createOrder(cart, total, customer)
      if (error) {
        toast('Lỗi: ' + error.message)
        return
      }

      const createdAt = data?.created_at ? new Date(data.created_at) : new Date()
      const orderNumber = data?.order_number || `TMP-${createdAt.getTime()}`
      const blob = await pdf(
        <InvoicePDF
          storeName={info.store_name}
          tagline={info.subtext}
          phone={info.phone}
          address={info.address}
          bankName={info.bank_name}
          bankAccountName={info.bank_account_name}
          bankAccountNumber={info.bank_account_number}
          customerName={customer.name}
          customerPhone={customer.phone}
          customerAddress={customer.address}
          items={cart}
          total={total}
          orderNumber={orderNumber}
          invoiceTemplate={info.invoice_template}
          createdAt={createdAt}
        />
      ).toBlob()

      const previewUrl = URL.createObjectURL(blob)
      const previewWindow = window.open(previewUrl, '_blank')

      if (!previewWindow) {
        URL.revokeObjectURL(previewUrl)
        toast('Trình duyệt chặn popup xem PDF!')
        return
      }

      setCart([])
      setCustomerName('')
      setCustomerPhone('')
      setCustomerAddress('')
      toast('Đã mở xem trước PDF')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Không thể tạo PDF'
      toast('Lỗi: ' + message)
    } finally {
      setOrdering(false)
    }
  }

  return (
    <>
      <Navbar active="sales" />
      <div className="main">
        <div className="page-heading">Bán hàng</div>
        <div className="sales-grid">
          <div className="card" style={{ marginBottom: 0 }}>
            <div className="card-header">
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <span className="card-title">Tất cả sản phẩm</span>
                <span className="badge badge-gray">{filtered.length}</span>
              </div>
              <div className="search-wrap">
                <svg viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/>
                </svg>
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  style={{ width:170 }}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Tên sản phẩm</th>
                    <th>ĐV</th>
                    <th>Giá</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {loadingProducts ? (
                    <tr className="loading-row"><td colSpan={5}>Đang tải...</td></tr>
                  ) : filtered.length === 0 ? (
                    <tr className="empty-row"><td colSpan={5}>Không có sản phẩm</td></tr>
                  ) : (
                    filtered.map((p, i) => (
                      <tr key={p.id}>
                        <td className="num" style={{ color:'var(--muted)' }}>{i + 1}</td>
                        <td style={{ fontWeight:500 }}>{p.name}</td>
                        <td><span className="badge badge-gray">{p.unit}</span></td>
                        <td className="num">{fmt(p.price)}</td>
                        <td className="actions">
                          <button className="btn btn-success btn-sm" onClick={() => addToCart(p)}>+ Thêm</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 0 }}>
            <div className="card-header">
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <span className="card-title">Đơn hàng</span>
                <span className="badge badge-green">{cart.length} SP</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={clearCart}>Xoá tất cả</button>
            </div>

            <div className="form-row" style={{ marginBottom: 16 }}>
              <div className="field field-lg">
                <label>Khách hàng</label>
                <input
                  type="text"
                  placeholder="Tên khách hàng"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                />
              </div>
              <div className="field field-md">
                <label>Số điện thoại</label>
                <input
                  type="text"
                  placeholder="SĐT"
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value)}
                />
              </div>
              <div className="field field-lg" style={{ flexBasis: '100%' }}>
                <label>Địa chỉ giao hàng</label>
                <input
                  type="text"
                  placeholder="Địa chỉ khách hàng"
                  value={customerAddress}
                  onChange={e => setCustomerAddress(e.target.value)}
                />
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Tên</th>
                    <th>ĐV</th>
                    <th style={{ width:110 }}>SL</th>
                    <th>Đơn giá</th>
                    <th>Thành tiền</th>
                    <th style={{ width:36 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.length === 0 ? (
                    <tr className="empty-row"><td colSpan={7}>Chưa có sản phẩm nào trong đơn</td></tr>
                  ) : (
                    cart.map((c, i) => (
                      <tr key={c.id}>
                        <td className="num" style={{ color:'var(--muted)' }}>{i + 1}</td>
                        <td style={{ fontWeight:500 }}>{c.name}</td>
                        <td><span className="badge badge-gray">{c.unit}</span></td>
                        <td>
                          <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ width:24, height:24, padding:0, minWidth:0, borderRadius:4, fontSize:14, lineHeight:1 }}
                              onClick={() => decrementQty(c.id)}
                            >−</button>
                            <input
                              type="number" className="qty-input"
                              value={c.qty} min="1"
                              onChange={e => changeQty(c.id, Number(e.target.value))}
                              style={{ width:36, textAlign:'center', height:26, fontSize:12 }}
                            />
                            <button
                              className="btn btn-ghost btn-sm"
                              style={{ width:24, height:24, padding:0, minWidth:0, borderRadius:4, fontSize:14, lineHeight:1 }}
                              onClick={() => incrementQty(c.id)}
                            >+</button>
                          </div>
                        </td>
                        <td className="num">{fmt(c.price)}</td>
                        <td className="num" style={{ fontWeight:600 }}>{fmt(c.price * c.qty)}</td>
                        <td className="actions">
                          <button className="btn btn-danger btn-sm" style={{ padding:'0 8px' }} onClick={() => removeFromCart(c.id)}>✕</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="order-footer">
              <div>
                <div className="total-label">Tổng cộng</div>
                <div className="total-value">{fmt(total)}</div>
              </div>
              <button
                className="btn btn-primary"
                onClick={handleOrder}
                disabled={ordering || cart.length === 0}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
                {ordering ? 'Đang tạo PDF...' : 'Xác nhận đơn & Xem PDF'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="toast" id="toast"></div>
    </>
  )
}
