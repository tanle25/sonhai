export function fmt(n: number): string {
  return new Intl.NumberFormat('vi-VN').format(n) + '₫'
}

export function toast(msg: string) {
  const el = document.getElementById('toast')
  if (!el) return
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), 2000)
}
