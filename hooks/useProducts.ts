'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Product } from '@/lib/supabase/types'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetch = useCallback(async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: true })
    if (!error && data) setProducts(data)
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    fetch()

    const channel = supabase
      .channel('products-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setProducts(prev => [...prev, payload.new as Product])
          } else if (payload.eventType === 'UPDATE') {
            setProducts(prev =>
              prev.map(p => p.id === payload.new.id ? payload.new as Product : p)
            )
          } else if (payload.eventType === 'DELETE') {
            setProducts(prev => prev.filter(p => p.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [fetch, supabase])

  const add = async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
    const { error } = await supabase.from('products').insert(product)
    return { error }
  }

  const update = async (id: string, product: Partial<Product>) => {
    const { error } = await supabase
      .from('products')
      .update({ ...product, updated_at: new Date().toISOString() })
      .eq('id', id)
    return { error }
  }

  const remove = async (id: string) => {
    const previousProducts = products
    setProducts(prev => prev.filter(product => product.id !== id))

    const { error } = await supabase.from('products').delete().eq('id', id)

    if (error) {
      setProducts(previousProducts)
    }

    return { error }
  }

  return { products, loading, add, update, remove, refetch: fetch }
}
