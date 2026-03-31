'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import { useStoreInfo } from '@/hooks/useOrders'

type SettingsForm = {
  store_name: string
  subtext: string
  phone: string
  address: string
  bank_name: string
  bank_account_name: string
  bank_account_number: string
  invoice_template: string
}

const STORE_DEFAULTS = {
  store_name: 'Quầy Bán Hàng',
  subtext: 'Cà phê & Đồ uống',
  phone: '0909 123 456',
  address: '123 Đường ABC, Quận 1, TP.HCM',
  bank_name: '',
  bank_account_name: '',
  bank_account_number: '',
  invoice_template: 'modern',
} satisfies SettingsForm

const INVOICE_TEMPLATES = [
  { id: 'modern', name: 'Hiện đại', badge: 'Mặc định' },
  { id: 'classic', name: 'Cổ điển', badge: 'Gọn gàng' },
  { id: 'minimal', name: 'Tối giản', badge: 'IBM Plex' },
  { id: 'anh-khang', name: 'Anh Khang', badge: 'Nổi bật' },
  { id: 'sonhai-v4-1', name: 'Sơn Hải V4.1', badge: 'Viền đen' },
  { id: 'sonhai-v4-2', name: 'Sơn Hải V4.2', badge: 'Navy sang' },
  { id: 'sonhai-v4-3', name: 'Sơn Hải V4.3', badge: 'Hai cột' },
] as const

export default function SettingsPage() {
  const { store, loading, updateStore } = useStoreInfo()
  const [saving, setSaving] = useState(false)
  const [savingTemplate, setSavingTemplate] = useState(false)
  const [draft, setDraft] = useState<SettingsForm | null>(null)
  const [activeTab, setActiveTab] = useState<'store' | 'invoice'>('store')

  const form: SettingsForm = draft ?? (store ? {
    store_name: store.store_name,
    subtext: store.subtext,
    phone: store.phone,
    address: store.address,
    bank_name: store.bank_name,
    bank_account_name: store.bank_account_name,
    bank_account_number: store.bank_account_number,
    invoice_template: store.invoice_template || 'modern',
  } : { ...STORE_DEFAULTS })

  const toast = (msg: string) => {
    const el = document.getElementById('toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('show')
    setTimeout(() => el.classList.remove('show'), 2000)
  }

  const setField = (key: keyof SettingsForm, value: string) => {
    setDraft(prev => ({ ...(prev ?? form), [key]: value }))
  }

  const buildPayload = (source: SettingsForm) => ({
    store_name: source.store_name.trim(),
    subtext: source.subtext.trim(),
    phone: source.phone.trim(),
    address: source.address.trim(),
    bank_name: source.bank_name.trim(),
    bank_account_name: source.bank_account_name.trim(),
    bank_account_number: source.bank_account_number.trim(),
    invoice_template: source.invoice_template,
  })

  const handleSave = async () => {
    setSaving(true)
    const { error } = await updateStore(buildPayload(form))
    setSaving(false)

    if (error) {
      toast(`Lỗi: ${error.message}`)
      return
    }

    toast('Đã lưu cài đặt')
  }

  const handleSelectTemplate = async (templateId: string) => {
    const nextForm = { ...form, invoice_template: templateId }
    setDraft(nextForm)
    setSavingTemplate(true)
    const { error } = await updateStore(buildPayload(nextForm))
    setSavingTemplate(false)

    if (error) {
      toast(`Lỗi: ${error.message}`)
      return
    }

    toast('Đã đổi mẫu hóa đơn')
  }

  return (
    <>
      <Navbar active="settings" />
      <div className="main">
        <div className="page-heading">Cài đặt cửa hàng</div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Thông tin shop</span>
          </div>

          <div className="settings-tabs">
            <button
              className={`nav-tab ${activeTab === 'store' ? 'active' : ''}`}
              onClick={() => setActiveTab('store')}
              type="button"
            >
              Thông tin shop
            </button>
            <button
              className={`nav-tab ${activeTab === 'invoice' ? 'active' : ''}`}
              onClick={() => setActiveTab('invoice')}
              type="button"
            >
              Mẫu hóa đơn
            </button>
          </div>

          {loading ? (
            <div className="loading-row" style={{ padding: 0 }}>
              <div style={{ padding: 24 }}>Đang tải cài đặt...</div>
            </div>
          ) : activeTab === 'store' ? (
            <div className="settings-grid">
              <div className="field">
                <label>Tên shop</label>
                <input
                  type="text"
                  value={form.store_name}
                  onChange={e => setField('store_name', e.target.value)}
                />
              </div>

              <div className="field">
                <label>Dịch vụ / mô tả ngắn</label>
                <input
                  type="text"
                  value={form.subtext}
                  onChange={e => setField('subtext', e.target.value)}
                />
              </div>

              <div className="field">
                <label>Số điện thoại</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={e => setField('phone', e.target.value)}
                />
              </div>

              <div className="field">
                <label>Địa chỉ</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={e => setField('address', e.target.value)}
                />
              </div>

              <div className="field">
                <label>Ngân hàng</label>
                <input
                  type="text"
                  placeholder="VD: Vietcombank"
                  value={form.bank_name}
                  onChange={e => setField('bank_name', e.target.value)}
                />
              </div>

              <div className="field">
                <label>Tên tài khoản</label>
                <input
                  type="text"
                  placeholder="Tên chủ tài khoản"
                  value={form.bank_account_name}
                  onChange={e => setField('bank_account_name', e.target.value)}
                />
              </div>

              <div className="field">
                <label>Số tài khoản</label>
                <input
                  type="text"
                  placeholder="Số tài khoản ngân hàng"
                  value={form.bank_account_number}
                  onChange={e => setField('bank_account_number', e.target.value)}
                />
              </div>
            </div>
          ) : (
            <div className="invoice-template-grid">
              {INVOICE_TEMPLATES.map(template => (
                <button
                  key={template.id}
                  type="button"
                  className={`invoice-template-card ${form.invoice_template === template.id ? 'selected' : ''}`}
                  onClick={() => handleSelectTemplate(template.id)}
                  disabled={savingTemplate}
                >
                  <div className="invoice-template-header">
                    <div>
                      <div className="invoice-template-name">{template.name}</div>
                      <div className="invoice-template-badge">{template.badge}</div>
                    </div>
                    <div className="invoice-template-check">
                      {savingTemplate && form.invoice_template === template.id
                        ? 'Đang lưu...'
                        : form.invoice_template === template.id
                          ? 'Đang chọn'
                          : 'Chọn mẫu'}
                    </div>
                  </div>

                  <div className={`invoice-preview ${template.id}`}>
                    {template.id === 'modern' && (
                      <>
                        <div className="invoice-preview-top split">
                          <div>
                            <div className="invoice-preview-title">Quầy Bán Hàng</div>
                            <div className="invoice-preview-line">123 Đường ABC</div>
                            <div className="invoice-preview-line">Cà phê & Đồ uống</div>
                          </div>
                          <div className="right">
                            <div className="invoice-preview-line strong">0909 123 456</div>
                            <div className="invoice-preview-line">NH: Vietcombank</div>
                            <div className="invoice-preview-line">STK: 0123456789</div>
                          </div>
                        </div>
                        <div className="invoice-preview-label">HÓA ĐƠN BÁN LẺ</div>
                        <div className="invoice-preview-info">
                          <div className="invoice-preview-bar long" />
                          <div className="invoice-preview-bar short" />
                        </div>
                      </>
                    )}

                    {template.id === 'classic' && (
                      <>
                        <div className="invoice-preview-top centered">
                          <div className="invoice-preview-title">Quầy Bán Hàng</div>
                          <div className="invoice-preview-line">Cà phê & Đồ uống</div>
                          <div className="invoice-preview-line strong">0909 123 456</div>
                          <div className="invoice-preview-line">123 Đường ABC</div>
                        </div>
                        <div className="invoice-preview-label">HÓA ĐƠN BÁN LẺ</div>
                        <div className="invoice-preview-info stacked">
                          <div className="invoice-preview-bar full" />
                          <div className="invoice-preview-bar full" />
                        </div>
                      </>
                    )}

                    {template.id === 'minimal' && (
                      <>
                        <div className="invoice-preview-top split minimal-head">
                          <div>
                            <div className="invoice-preview-title compact">SHOP</div>
                            <div className="invoice-preview-line">123 Đường ABC</div>
                            <div className="invoice-preview-line">Cà phê & Đồ uống</div>
                          </div>
                          <div className="right">
                            <div className="invoice-preview-line strong">0909 123 456</div>
                            <div className="invoice-preview-line">NH: Vietcombank</div>
                            <div className="invoice-preview-line">STK: 0123456789</div>
                          </div>
                        </div>
                        <div className="invoice-preview-label spaced">HÓA ĐƠN BÁN HÀNG</div>
                        <div className="invoice-preview-meta-row">
                          <div className="invoice-preview-meta-chip" />
                          <div className="invoice-preview-meta-chip short" />
                        </div>
                        <div className="invoice-preview-customer shaded">
                          <div className="invoice-preview-bar full" />
                          <div className="invoice-preview-bar medium" />
                        </div>
                      </>
                    )}

                    {template.id === 'anh-khang' && (
                      <>
                        <div className="invoice-preview-top centered anh-khang-head">
                          <div className="invoice-preview-title accent">ANH KHANG</div>
                          <div className="invoice-preview-line">Địa chỉ: Sông Bôi - Phú Nghĩa - Lạc Thủy</div>
                          <div className="invoice-preview-line strong accent">ĐT: 03.4249.2019 - 0966.391.813</div>
                          <div className="invoice-preview-line tiny">
                            CÀI ĐẶT - SỬA CHỮA - MÁY IN - CAMERA
                          </div>
                        </div>
                        <div className="invoice-preview-label accent">HÓA ĐƠN BÁN HÀNG</div>
                        <div className="invoice-preview-meta-row anh-khang-meta">
                          <div className="invoice-preview-line tiny">Ngày .... tháng .... năm ....</div>
                          <div className="invoice-preview-code">Số: 0000001</div>
                        </div>
                        <div className="invoice-preview-info stacked anh-khang-customer">
                          <div className="invoice-preview-bar full dotted" />
                          <div className="invoice-preview-info">
                            <div className="invoice-preview-bar full dotted" />
                            <div className="invoice-preview-bar full dotted" />
                          </div>
                        </div>
                      </>
                    )}

                    {template.id === 'sonhai-v4-1' && (
                      <>
                        <div className="invoice-preview-top centered sonhai-v4 sonhai-v4-1">
                          <div className="invoice-preview-title dark">Điện Nước Sơn Hải</div>
                          <div className="invoice-preview-line">Chuyên Thi Công Lắp Đặt Các Thiết Bị Điện Nước</div>
                          <div className="invoice-preview-line">Đội 5, Thôn Gia Hòa, Xã Hoằng Châu, Tỉnh Thanh Hóa</div>
                          <div className="invoice-preview-line strong">0909 123 456 · MB Bank · 0123456789</div>
                        </div>
                        <div className="invoice-preview-label dark">HÓA ĐƠN BÁN HÀNG</div>
                        <div className="invoice-preview-info">
                          <div className="invoice-preview-bar long dotted" />
                          <div className="invoice-preview-bar short dotted" />
                        </div>
                      </>
                    )}

                    {template.id === 'sonhai-v4-2' && (
                      <>
                        <div className="invoice-preview-top split sonhai-v4 sonhai-v4-2">
                          <div>
                            <div className="invoice-preview-title dark">Điện Nước Sơn Hải</div>
                            <div className="invoice-preview-line">Chuyên Thi Công Lắp Đặt Các Thiết Bị Điện Nước</div>
                            <div className="invoice-preview-line">Đội 5, Thôn Gia Hòa, Xã Hoằng Châu</div>
                          </div>
                          <div>
                            <div className="invoice-preview-line strong">0909 123 456</div>
                            <div className="invoice-preview-line">MB Bank · 0123456789</div>
                            <div className="invoice-preview-line">CTK: Nguyễn Khắc Sơn</div>
                          </div>
                        </div>
                        <div className="invoice-preview-label dark">HÓA ĐƠN BÁN HÀNG</div>
                        <div className="invoice-preview-info">
                          <div className="invoice-preview-bar long dotted" />
                          <div className="invoice-preview-bar short dotted" />
                        </div>
                      </>
                    )}

                    {template.id === 'sonhai-v4-3' && (
                      <>
                        <div className="invoice-preview-top split sonhai-v4 sonhai-v4-3">
                          <div>
                            <div className="invoice-preview-title dark small">Điện Nước Sơn Hải</div>
                            <div className="invoice-preview-line">Chuyên Thi Công Lắp Đặt Các Thiết Bị Điện Nước</div>
                            <div className="invoice-preview-line">Đội 5, Thôn Gia Hòa, Xã Hoằng Châu</div>
                          </div>
                          <div>
                            <div className="invoice-preview-line strong">0909 123 456</div>
                            <div className="invoice-preview-line">MB Bank · 0123456789</div>
                            <div className="invoice-preview-line">CTK: Nguyễn Khắc Sơn</div>
                          </div>
                        </div>
                        <div className="invoice-preview-label dark">HÓA ĐƠN BÁN HÀNG</div>
                        <div className="invoice-preview-info">
                          <div className="invoice-preview-bar long dotted" />
                          <div className="invoice-preview-bar short dotted" />
                        </div>
                      </>
                    )}

                    <div className={`invoice-preview-table ${template.id}`}>
                      <div className="row header" />
                      <div className="row" />
                      <div className="row" />
                      <div className="row" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="divider" />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving || loading}>
              {saving ? 'Đang lưu...' : 'Lưu cài đặt'}
            </button>
          </div>
        </div>
      </div>

      <div className="toast" id="toast"></div>
    </>
  )
}
