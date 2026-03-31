export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          name: string
          unit: string
          price: number
          stock: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          unit: string
          price: number
          stock: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          unit?: string
          price?: number
          stock?: number
          created_at?: string
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          total: number
          items: Json
          status: string
          created_at: string
          order_num: number
          order_number: string
          customer_name: string
          customer_phone: string
          customer_address: string
        }
        Insert: {
          id?: string
          total: number
          items: Json
          status?: string
          created_at?: string
          order_num?: number
          order_number?: string
          customer_name?: string
          customer_phone?: string
          customer_address?: string
        }
        Update: {
          id?: string
          total?: number
          items?: Json
          status?: string
          created_at?: string
          order_num?: number
          order_number?: string
          customer_name?: string
          customer_phone?: string
          customer_address?: string
        }
      }
      store_info: {
        Row: {
          id: string
          store_name: string
          subtext: string
          phone: string
          address: string
          bank_name: string
          bank_account_name: string
          bank_account_number: string
          invoice_template: string
          updated_at: string
        }
        Insert: {
          id?: string
          store_name?: string
          subtext?: string
          phone?: string
          address?: string
          bank_name?: string
          bank_account_name?: string
          bank_account_number?: string
          invoice_template?: string
          updated_at?: string
        }
        Update: {
          id?: string
          store_name?: string
          subtext?: string
          phone?: string
          address?: string
          bank_name?: string
          bank_account_name?: string
          bank_account_number?: string
          invoice_template?: string
          updated_at?: string
        }
      }
    }
  }
}

export type Product = Database['public']['Tables']['products']['Row']
export type Order = Database['public']['Tables']['orders']['Row']
export type StoreInfo = Database['public']['Tables']['store_info']['Row']
export type CartItem = {
  id: string
  name: string
  unit: string
  price: number
  qty: number
}
