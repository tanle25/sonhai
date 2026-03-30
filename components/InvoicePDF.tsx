'use client'

import { Document, Font, Page, StyleSheet, Text, View } from '@react-pdf/renderer'

interface CartItemPDF {
  id: string
  name: string
  unit: string
  price: number
  qty: number
}

interface Props {
  storeName: string
  tagline: string
  phone: string
  address: string
  customerName: string
  customerPhone: string
  customerAddress: string
  items: CartItemPDF[]
  total: number
  orderNumber: string
  createdAt?: Date
}

Font.register({
  family: 'ArialCustom',
  fonts: [
    { src: '/fonts/Arial.ttf', fontWeight: 400 },
    { src: '/fonts/Arial-Bold.ttf', fontWeight: 700 },
  ],
})

const ITEMS_PER_PAGE = 20

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    color: '#000000',
    fontFamily: 'ArialCustom',
    fontSize: 11,
    paddingTop: 14,
    paddingRight: 14,
    paddingBottom: 14,
    paddingLeft: 14,
  },
  invoice: {
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 14,
  },
  header: {
    marginBottom: 14,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 24,
    marginBottom: 14,
  },
  headerColumn: {
    flexGrow: 1,
    flexBasis: 0,
    alignItems: 'center',
  },
  invoiceTitle: {
    fontSize: 17,
    fontWeight: 700,
    textTransform: 'uppercase',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 1.25,
  },
  shopName: {
    fontSize: 22,
    fontWeight: 700,
  },
  shopLine: {
    fontSize: 12,
    color: '#555555',
    marginTop: 3,
    textAlign: 'center',
  },
  shopPhone: {
    fontSize: 14,
    fontWeight: 600,
    marginTop: 3,
    textAlign: 'center',
  },
  customerInfo: {
    marginBottom: 10,
    gap: 5,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    flexShrink: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#aaaaaa',
    paddingBottom: 2,
  },
  customerNameField: {
    flexGrow: 2,
  },
  customerPhoneField: {
    flexGrow: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: 700,
    color: '#777777',
    marginRight: 4,
  },
  value: {
    fontSize: 12,
    flexGrow: 1,
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#aaaaaa',
    borderBottomWidth: 0,
  },
  tableRow: {
    flexDirection: 'row',
  },
  th: {
    backgroundColor: '#f0f0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#aaaaaa',
    borderRightWidth: 1,
    borderRightColor: '#aaaaaa',
    fontSize: 11.5,
    fontWeight: 700,
    paddingVertical: 5,
    paddingHorizontal: 4,
    textAlign: 'center',
  },
  td: {
    borderBottomWidth: 1,
    borderBottomColor: '#dddddd',
    borderRightWidth: 1,
    borderRightColor: '#dddddd',
    fontSize: 12,
    paddingVertical: 4,
    paddingHorizontal: 4,
    textAlign: 'center',
  },
  colIndex: {
    width: '9%',
    color: '#555555',
  },
  colName: {
    width: '43%',
    textAlign: 'left',
  },
  colQty: {
    width: '12%',
  },
  colPrice: {
    width: '18%',
    textAlign: 'right',
  },
  colTotal: {
    width: '18%',
    textAlign: 'right',
    borderRightWidth: 0,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#aaaaaa',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1.5,
    borderTopColor: '#333333',
    paddingVertical: 5,
    paddingHorizontal: 4,
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: 700,
  },
  totalValue: {
    fontSize: 13,
    fontWeight: 700,
    minWidth: 120,
    textAlign: 'right',
  },
  bottom: {
    paddingTop: 0,
    fontSize: 11,
    color: '#555555',
  },
  signatures: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 24,
  },
  sigBlock: {
    flexGrow: 1,
    flexBasis: 0,
    fontSize: 11,
  },
  sigInner: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  sigTitle: {
    fontWeight: 700,
    marginBottom: 2,
    textAlign: 'center',
  },
  sigNote: {
    fontSize: 10,
    color: '#777777',
    marginBottom: 44,
    textAlign: 'center',
  },
  sigDate: {
    fontSize: 10.5,
    color: '#555555',
    marginBottom: 8,
    textAlign: 'center',
  },
  metaRow: {
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 9.5,
    color: '#666666',
    fontWeight: 700,
  },
})

const FMT = (n: number) => new Intl.NumberFormat('vi-VN').format(n) + 'đ'

function chunkItems(items: CartItemPDF[], size: number) {
  const pages: CartItemPDF[][] = []
  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size))
  }
  return pages.length > 0 ? pages : [[]]
}

export default function InvoicePDF({
  storeName,
  tagline,
  phone,
  address,
  customerName,
  customerPhone,
  customerAddress,
  items,
  total,
  orderNumber,
  createdAt = new Date(),
}: Props) {
  const itemPages = chunkItems(items, ITEMS_PER_PAGE)

  return (
    <Document title={`Hóa đơn - ${storeName}`}>
      {itemPages.map((pageItems, pageIndex) => {
        const rows = Array.from(
          { length: Math.max(pageItems.length, ITEMS_PER_PAGE) },
          (_, rowIndex) => pageItems[rowIndex] ?? null
        )
        const pageNumber = pageIndex + 1
        const totalPages = itemPages.length

        return (
          <Page key={`page-${pageNumber}`} size="A4" style={styles.page}>
            <View style={styles.invoice}>
              <View style={styles.header}>
                <View style={styles.headerTop}>
                  <View style={styles.headerColumn}>
                    <Text style={styles.shopName}>{storeName}</Text>
                    {tagline ? <Text style={styles.shopLine}>{tagline}</Text> : null}
                  </View>
                  <View style={styles.headerColumn}>
                    {phone ? <Text style={styles.shopPhone}>{phone}</Text> : null}
                    {address ? <Text style={styles.shopLine}>{address}</Text> : null}
                  </View>
                </View>
                <Text style={styles.invoiceTitle}>Hóa đơn bán lẻ</Text>
              </View>

              <View style={styles.customerInfo}>
                <View style={styles.infoRow}>
                  <View style={[styles.field, styles.customerNameField]}>
                    <Text style={styles.label}>Khách hàng:</Text>
                    <Text style={styles.value}>{customerName || ' '}</Text>
                  </View>
                  <View style={[styles.field, styles.customerPhoneField]}>
                    <Text style={styles.label}>SĐT:</Text>
                    <Text style={styles.value}>{customerPhone || ' '}</Text>
                  </View>
                </View>
                <View style={styles.infoRow}>
                  <View style={styles.field}>
                    <Text style={styles.label}>Địa chỉ:</Text>
                    <Text style={styles.value}>{customerAddress || ' '}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.table}>
                <View style={styles.tableRow}>
                  <Text style={[styles.th, styles.colIndex]}>TT</Text>
                  <Text style={[styles.th, styles.colName]}>Tên Hàng</Text>
                  <Text style={[styles.th, styles.colQty]}>SL</Text>
                  <Text style={[styles.th, styles.colPrice]}>Đơn Giá</Text>
                  <Text style={[styles.th, styles.colTotal]}>Thành Tiền</Text>
                </View>

                {rows.map((item, rowIndex) => {
                  const serialNumber = pageIndex * ITEMS_PER_PAGE + rowIndex + 1

                  return (
                    <View key={`${item?.id ?? 'empty'}-${pageIndex}-${rowIndex}`} style={styles.tableRow}>
                      <Text style={[styles.td, styles.colIndex]}>{serialNumber}</Text>
                      <Text style={[styles.td, styles.colName]}>{item?.name ?? ' '}</Text>
                      <Text style={[styles.td, styles.colQty]}>{item?.qty ?? ' '}</Text>
                      <Text style={[styles.td, styles.colPrice]}>{item ? FMT(item.price) : ' '}</Text>
                      <Text style={[styles.td, styles.colTotal]}>{item ? FMT(item.price * item.qty) : ' '}</Text>
                    </View>
                  )
                })}
              </View>

              <View style={styles.footer}>
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Tổng cộng</Text>
                  <Text style={styles.totalValue}>{FMT(total)}</Text>
                </View>
              </View>

              <View style={styles.bottom}>
                <View style={styles.signatures}>
                  <View style={styles.sigBlock}>
                    <View style={styles.sigInner}>
                      <Text style={styles.sigTitle}>Khách hàng</Text>
                      <Text style={styles.sigNote}>(Ký, ghi rõ họ tên)</Text>
                    </View>
                  </View>
                  <View style={styles.sigBlock}>
                    <View style={styles.sigInner}>
                      <Text style={styles.sigDate}>
                        Ngày {createdAt.getDate()} Tháng {createdAt.getMonth() + 1} Năm {createdAt.getFullYear()}
                      </Text>
                      <Text style={styles.sigTitle}>Đại diện cửa hàng</Text>
                      <Text style={styles.sigNote}>(Ký, ghi rõ họ tên)</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>Mã đơn: {orderNumber}</Text>
                  <Text style={styles.metaText}>Trang {pageNumber}/{totalPages}</Text>
                </View>
              </View>
            </View>
          </Page>
        )
      })}
    </Document>
  )
}
