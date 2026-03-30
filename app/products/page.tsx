'use client'

import { useState, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import { useProducts } from '@/hooks/useProducts'
import { fmt } from '@/lib/utils'
import type { Product } from '@/lib/supabase/types'

export default function ProductsPage() {
  const { products, loading, add, update, remove } = useProducts()

  const [editingId, setEditingId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [saving, setSaving] = useState(false)

  const [fName,  setFName]  = useState('')
  const [fUnit,  setFUnit]  = useState('')
  const [fPrice, setFPrice] = useState('')
  const [fStock, setFStock] = useState('')
  const [fErr,   setFErr]   = useState(false)

  const toast = (msg: string) => {
    const el = document.getElementById('toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('show')
    setTimeout(() => el.classList.remove('show'), 2000)
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return products.filter(p => p.name.toLowerCase().includes(q))
  }, [products, search])

  const startEdit = (p: Product) => {
    setEditingId(p.id)
    setFName(p.name)
    setFUnit(p.unit)
    setFPrice(String(p.price))
    setFStock(String(p.stock))
    setFErr(false)
  }

  const cancelEdit = () => {
    setEditingId(null)
    clearForm()
  }

  const clearForm = () => {
    setFName(''); setFUnit(''); setFPrice(''); setFStock('')
    setFErr(false)
  }

  const handleSave = async () => {
    if (!fName || !fUnit || !fPrice || !fStock) {
      setFErr(true); return
    }
    setFErr(false)
    setSaving(true)
    if (editingId) {
      await update(editingId, {
        name: fName.trim(),
        unit: fUnit.trim(),
        price: Number(fPrice),
        stock: Number(fStock),
      })
      toast('Đã cập nhật sản phẩm')
      setEditingId(null)
    } else {
      await add({
        name: fName.trim(),
        unit: fUnit.trim(),
        price: Number(fPrice),
        stock: Number(fStock),
      })
      toast('Đã thêm sản phẩm')
    }
    clearForm()
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Xoá sản phẩm này?')) return
    await remove(id)
    toast('Đã xoá sản phẩm')
  }

  return (
    <>
      <Navbar active="products" />
      <div className="main">
        <div className="page-heading">Quản lý sản phẩm</div>

        {/* FORM CARD */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">
              {editingId ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
            </span>
            {editingId && (
              <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>
                Huỷ
              </button>
            )}
          </div>
          <div className="form-row">
            <div className="field field-lg">
              <label>Tên sản phẩm</label>
              <input
                type="text"
                placeholder="Tên sản phẩm..."
                value={fName}
                onChange={e => setFName(e.target.value)}
              />
            </div>
            <div className="field field-sm">
              <label>Đơn vị</label>
              <input
                type="text"
                placeholder="cái, ly..."
                value={fUnit}
                onChange={e => setFUnit(e.target.value)}
              />
            </div>
            <div className="field field-md">
              <label>Giá (₫)</label>
              <input
                type="number"
                placeholder="0"
                min="0"
                value={fPrice}
                onChange={e => setFPrice(e.target.value)}
              />
            </div>
            <div className="field field-sm">
              <label>Tồn kho</label>
              <input
                type="number"
                placeholder="0"
                min="0"
                value={fStock}
                onChange={e => setFStock(e.target.value)}
              />
            </div>
            <div className="field">
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={saving}
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2H4L2 4v10h12V4l-1-2z"/>
                  <rect x="5" y="9" width="6" height="5" rx="0.5"/>
                  <rect x="5" y="2" width="5" height="4" rx="0.5"/>
                </svg>
                {editingId ? 'Cập nhật' : 'Lưu'}
              </button>
            </div>
          </div>
          <div className={`err-msg ${fErr ? 'show' : ''}`}>
            Vui lòng điền đầy đủ thông tin.
          </div>
        </div>

        {/* TABLE CARD */}
        <div className="card">
          <div className="card-header">
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <span className="card-title">Danh sách sản phẩm</span>
              <span className="badge badge-gray">{filtered.length}</span>
            </div>
            <div className="search-wrap">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/>
              </svg>
              <input
                type="text"
                placeholder="Tìm kiếm..."
                style={{ width:200 }}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style={{ width:40 }}>#</th>
                  <th>Tên sản phẩm</th>
                  <th style={{ width:90 }}>Đơn vị</th>
                  <th style={{ width:130 }}>Giá</th>
                  <th style={{ width:100 }}>Tồn kho</th>
                  <th style={{ width:120 }}>Trạng thái</th>
                  <th style={{ width:120 }}></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr className="loading-row">
                    <td colSpan={7}>Đang tải...</td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr className="empty-row">
                    <td colSpan={7}>Không có sản phẩm nào</td>
                  </tr>
                ) : (
                  filtered.map((p, i) => (
                    <tr key={p.id}>
                      <td className="num" style={{ color:'var(--muted)' }}>{i + 1}</td>
                      <td style={{ fontWeight:500 }}>{p.name}</td>
                      <td><span className="badge badge-gray">{p.unit}</span></td>
                      <td className="num">{fmt(p.price)}</td>
                      <td className="num">{p.stock}</td>
                      <td>
                        {p.stock > 0
                          ? <span className="badge badge-green">Còn hàng</span>
                          : <span className="badge badge-red">Hết hàng</span>}
                      </td>
                      <td className="actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => startEdit(p)}
                        >
                          Sửa
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{ marginLeft:4 }}
                          onClick={() => handleDelete(p.id)}
                        >
                          Xoá
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="toast" id="toast"></div>
    </>
  )
}
