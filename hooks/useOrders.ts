'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Order } from '@/lib/supabase/types'
import type { CartItem } from '@/lib/supabase/types'
import type { StoreInfo } from '@/lib/supabase/types'

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel('orders-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'orders' },
        (payload) => {
          setOrders(prev => [payload.new as Order, ...prev])
        }
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [supabase])

  const createOrder = async (
    items: CartItem[],
    total: number,
    customer: { name?: string; phone?: string; address?: string } = {}
  ) => {
    setLoading(true)
    const { data, error } = await supabase
      .from('orders')
      .insert({
        total,
        items: items as unknown as object,
        status: 'completed',
        customer_name: customer.name || '',
        customer_phone: customer.phone || '',
        customer_address: customer.address || '',
      })
      .select()
      .single()
    setLoading(false)
    return { data, error }
  }

  return { orders, loading, createOrder }
}

// ── HOOK: store info ──────────────────────────────────────────
export function useStoreInfo() {
  const [store, setStore] = useState<StoreInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase
      .from('store_info')
      .select('id, store_name, subtext, phone, address, bank_name, bank_account_name, bank_account_number, invoice_template, updated_at')
      .single()
      .then(({ data }) => {
        if (data) setStore(data)
        setLoading(false)
      })
  }, [supabase])

  const updateStore = async (info: Omit<StoreInfo, 'id' | 'updated_at'>) => {
    const updatedAt = new Date().toISOString()
    const { error } = await supabase
      .from('store_info')
      .update({ ...info, updated_at: updatedAt })
      .eq('id', 'config')
    if (!error) {
      setStore({
        id: 'config',
        updated_at: updatedAt,
        ...info,
      })
    }
    return { error }
  }

  return { store, loading, updateStore }
}
