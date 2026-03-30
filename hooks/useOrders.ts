'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Order } from '@/lib/supabase/types'
import type { CartItem } from '@/lib/supabase/types'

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
  const [store, setStore] = useState<{
    store_name: string
    subtext: string
    phone: string
    address: string
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase
      .from('store_info')
      .select('store_name, subtext, phone, address')
      .single()
      .then(({ data }) => {
        if (data) setStore(data)
        setLoading(false)
      })
  }, [supabase])

  const updateStore = async (info: { store_name: string; subtext: string; phone: string; address: string }) => {
    const { error } = await supabase
      .from('store_info')
      .update({ ...info, updated_at: new Date().toISOString() })
      .eq('id', 'config')
    if (!error) setStore(info)
    return { error }
  }

  return { store, loading, updateStore }
}