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
  bankName: string
  bankAccountName: string
  bankAccountNumber: string
  customerName: string
  customerPhone: string
  customerAddress: string
  items: CartItemPDF[]
  total: number
  orderNumber: string
  invoiceTemplate: string
  createdAt?: Date
}

Font.register({
  family: 'ArialCustom',
  fonts: [
    { src: '/fonts/Arial.ttf', fontWeight: 400 },
    { src: '/fonts/Arial-Bold.ttf', fontWeight: 700 },
  ],
})

const DEFAULT_ITEMS_PER_PAGE = 17
const TWO_COLUMN_ITEMS_PER_PAGE = 18
const SONHAI_ONE_COLUMN_ITEMS_PER_PAGE = 17
const SONHAI_TWO_COLUMN_ITEMS_PER_PAGE = 18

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
  invoiceSonHai1: {
    borderStyle: 'dashed',
    borderColor: '#d1d5db',
    borderWidth: 1.2,
    paddingTop: 18,
    paddingRight: 18,
    paddingBottom: 18,
    paddingLeft: 18,
  },
  invoiceSonHai2: {
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    padding: 0,
  },
  invoiceSonHai3: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    paddingTop: 10,
    paddingRight: 18,
    paddingBottom: 18,
    paddingLeft: 18,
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
  sonhaiHeaderCenter: {
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#111111',
    paddingBottom: 12,
    marginBottom: 14,
  },
  sonhaiHeaderSplit: {
    flexDirection: 'row',
    paddingBottom: 12,
    marginBottom: 14,
    borderBottomWidth: 1.5,
    borderBottomColor: '#111111',
  },
  sonhaiHeaderSplitPlain: {
    borderBottomWidth: 0,
    marginBottom: 10,
  },
  sonhaiHeaderSplitCell: {
    flexGrow: 1,
    flexBasis: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sonhaiHeaderSplitLeft: {
    paddingRight: 14,
    borderRightWidth: 1,
    borderRightColor: '#dddddd',
  },
  sonhaiHeaderSplitRight: {
    paddingLeft: 14,
  },
  sonhaiName: {
    fontSize: 21,
    fontWeight: 700,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: '#111111',
  },
  sonhaiNameCompact: {
    fontSize: 19,
  },
  sonhaiInfo: {
    fontSize: 11.5,
    color: '#444444',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 1.45,
  },
  sonhaiInfoStrong: {
    color: '#111111',
    fontWeight: 700,
  },
  sonhaiInfoSubtle: {
    fontSize: 11,
    color: '#666666',
  },
  sonhaiHeaderInline: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
    marginTop: 5,
  },
  sonhaiTitle: {
    fontSize: 17,
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: '#111111',
  },
  sonhaiTitleWrap: {
    marginBottom: 14,
    alignItems: 'center',
  },
  sonhaiTitleWrapWithBorder: {
    alignItems: 'center',
    paddingBottom: 8,
    marginBottom: 14,
  },
  sonhaiTitleUnderline: {
    width: 160,
    height: 1.5,
    backgroundColor: '#111111',
    marginTop: 8,
  },
  sonhaiTitleWrapTopBar: {
    paddingTop: 6,
    borderTopWidth: 4,
    borderTopColor: '#111111',
  },
  sonhaiBodyTopBar: {
    height: 3,
    backgroundColor: '#111111',
  },
  sonhaiBodyBottomBar: {
    height: 3,
    backgroundColor: '#111111',
    marginTop: 16,
  },
  sonhaiCustomer: {
    marginBottom: 11,
    gap: 6,
  },
  sonhaiCustomerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sonhaiLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: '#111111',
  },
  sonhaiDots: {
    flexGrow: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#999999',
    borderBottomStyle: 'dotted',
    minHeight: 10,
  },
  sonhaiPhoneDots: {
    width: 150,
    borderBottomWidth: 1,
    borderBottomColor: '#999999',
    borderBottomStyle: 'dotted',
    minHeight: 10,
  },
  headerColumn: {
    flexGrow: 1,
    flexBasis: 0,
    alignItems: 'center',
  },
  headerColumnPrimary: {
    flexGrow: 1.2,
  },
  headerColumnSecondary: {
    flexGrow: 0.8,
  },
  headerClassic: {
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
  },
  classicBankBlock: {
    width: '100%',
    alignItems: 'center',
  },
  headerMinimal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#111111',
    marginBottom: 14,
    gap: 18,
  },
  headerMinimalCol: {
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
  shopLineCompact: {
    fontSize: 10.5,
    lineHeight: 1.4,
    textAlign: 'center',
  },
  shopPhone: {
    fontSize: 14,
    fontWeight: 600,
    marginTop: 3,
    textAlign: 'center',
  },
  companyMeta: {
    fontSize: 9.5,
    color: '#555555',
    lineHeight: 1.6,
    textAlign: 'center',
  },
  companyMetaStrong: {
    fontSize: 10,
    color: '#111111',
    fontWeight: 600,
  },
  companyMetaAnhKhang: {
    fontSize: 9.5,
    color: '#333333',
    lineHeight: 1.7,
    textAlign: 'center',
  },
  companyMetaServices: {
    fontSize: 8.5,
    color: '#222222',
    lineHeight: 1.6,
    textAlign: 'center',
    marginTop: 2,
  },
  invoiceTitleClassic: {
    fontSize: 16,
    letterSpacing: 1,
  },
  shopNameClassic: {
    fontSize: 20,
    textAlign: 'center',
    width: '100%',
  },
  shopLineClassic: {
    fontSize: 10.5,
    lineHeight: 1.45,
    textAlign: 'center',
    width: '100%',
  },
  classicInfoLine: {
    fontSize: 10.5,
    lineHeight: 1.45,
    textAlign: 'center',
    width: '100%',
    color: '#555555',
  },
  shopPhoneClassic: {
    fontSize: 10.5,
    textAlign: 'center',
    fontWeight: 400,
    width: '100%',
  },
  invoiceTitleMinimal: {
    fontSize: 16,
    letterSpacing: 2,
  },
  invoiceTitleAnhKhang: {
    fontSize: 18,
    color: '#c62828',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  shopNameMinimal: {
    fontSize: 20,
    letterSpacing: 3,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  shopNameAnhKhang: {
    fontSize: 24,
    color: '#c62828',
    letterSpacing: 2,
    textAlign: 'center',
  },
  shopLineAnhKhang: {
    color: '#333333',
    fontSize: 10,
    textAlign: 'center',
  },
  shopPhoneAnhKhang: {
    color: '#c62828',
    fontSize: 10.5,
    textAlign: 'center',
  },
  dateRowAnhKhang: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 1,
    marginBottom: 5,
    paddingHorizontal: 2,
  },
  dateTextAnhKhang: {
    fontSize: 10,
    color: '#444444',
  },
  invoiceNumberAnhKhang: {
    fontSize: 12,
    fontWeight: 700,
    color: '#c62828',
  },
  customerInfoAnhKhang: {
    marginBottom: 6,
    gap: 4,
  },
  customerLineAnhKhang: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 11,
  },
  customerSplitAnhKhang: {
    flexDirection: 'row',
    gap: 10,
  },
  customerPartAnhKhangWide: {
    flexGrow: 1.8,
    flexBasis: 0,
  },
  customerPartAnhKhangNarrow: {
    flexGrow: 1,
    flexBasis: 0,
  },
  customerDotsAnhKhang: {
    flexGrow: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#888888',
    borderBottomStyle: 'dotted',
    minHeight: 10,
  },
  customerInfo: {
    marginBottom: 8,
    gap: 4,
  },
  customerInfoMinimal: {
    backgroundColor: '#f7f7f7',
    paddingTop: 10,
    paddingRight: 12,
    paddingBottom: 10,
    paddingLeft: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#111111',
  },
  customerInfoMinimalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 24,
    rowGap: 8,
  },
  customerFieldMinimal: {
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    flexBasis: '46%',
    gap: 6,
  },
  customerFieldMinimalFull: {
    flexBasis: '100%',
  },
  lineMinimal: {
    flexGrow: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#bbbbbb',
    minHeight: 14,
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
  thMinimal: {
    backgroundColor: '#111111',
    color: '#ffffff',
    borderColor: '#111111',
    fontSize: 9.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  thAnhKhang: {
    backgroundColor: '#ffffff',
    borderColor: '#c62828',
    borderBottomColor: '#c62828',
    borderRightColor: '#c62828',
    color: '#111111',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  thSonHaiDark: {
    backgroundColor: '#111111',
    color: '#ffffff',
    borderColor: '#333333',
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
  thSonHaiGray: {
    backgroundColor: '#333333',
    color: '#ffffff',
    borderColor: '#555555',
    borderBottomWidth: 1,
    borderRightWidth: 1,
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
  tdMinimalEven: {
    backgroundColor: '#fafafa',
  },
  tdAnhKhang: {
    borderBottomColor: '#c62828',
    borderRightColor: '#c62828',
    borderBottomWidth: 1.2,
    borderRightWidth: 1.2,
  },
  tdSonHaiLight: {
    borderColor: '#cccccc',
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
  tdSonHaiGray: {
    borderColor: '#dddddd',
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
  tdStriped: {
    backgroundColor: '#f5f5f5',
  },
  colIndexAnhKhang: {
    width: '7%',
  },
  colNameAnhKhang: {
    width: '34%',
    textAlign: 'left',
  },
  colUnitAnhKhang: {
    width: '11%',
  },
  colQtyAnhKhang: {
    width: '14%',
  },
  colPriceAnhKhang: {
    width: '15%',
    textAlign: 'right',
  },
  colTotalAnhKhang: {
    width: '19%',
    textAlign: 'right',
    borderRightWidth: 0,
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
  footerSonHaiNone: {
    borderTopWidth: 0,
  },
  footerMinimal: {
    borderTopWidth: 0,
  },
  footerAnhKhang: {
    borderTopColor: '#c62828',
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
  totalRowMinimal: {
    backgroundColor: '#111111',
    borderTopColor: '#111111',
  },
  totalLabelMinimal: {
    color: '#ffffff',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  totalValueMinimal: {
    color: '#ffffff',
  },
  totalRowAnhKhang: {
    borderTopColor: '#c62828',
  },
  totalLabelAnhKhang: {
    color: '#c62828',
    minWidth: 'auto',
  },
  bottom: {
    paddingTop: 0,
    fontSize: 11,
    color: '#555555',
  },
  sonhaiFooter: {
    marginTop: 14,
  },
  sonhaiFooterDate: {
    fontSize: 12,
    color: '#444444',
    textAlign: 'right',
    marginBottom: 8,
  },
  sonhaiFooterBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 16,
  },
  sonhaiSignatures: {
    flexDirection: 'row',
    gap: 34,
    marginLeft: 'auto',
  },
  sonhaiSigBlock: {
    alignItems: 'center',
    width: 118,
  },
  sonhaiSigTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: '#111111',
    marginBottom: 4,
    textAlign: 'center',
  },
  sonhaiSigSpace: {
    height: 36,
    width: '100%',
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
    marginBottom: 0,
    textAlign: 'center',
  },
  sigInnerAnhKhang: {
    minHeight: 50,
  },
  sigTitleAnhKhang: {
    color: '#c62828',
    fontSize: 11.5,
  },
  sigNoteAnhKhang: {
    fontSize: 9.5,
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
  metaRowMinimal: {
    borderTopColor: '#111111',
  },
  metaRowAnhKhang: {
    borderTopColor: '#c62828',
  },
  metaTextAnhKhang: {
    color: '#c62828',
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
  bankName,
  bankAccountName,
  bankAccountNumber,
  customerName,
  customerPhone,
  customerAddress,
  items,
  total,
  orderNumber,
  invoiceTemplate,
  createdAt = new Date(),
}: Props) {
  const isClassic = invoiceTemplate === 'classic'
  const isMinimal = invoiceTemplate === 'minimal'
  const isAnhKhang = invoiceTemplate === 'anh-khang'
  const isSonHaiV41 = invoiceTemplate === 'sonhai-v4-1'
  const isSonHaiV42 = invoiceTemplate === 'sonhai-v4-2'
  const isSonHaiV43 = invoiceTemplate === 'sonhai-v4-3'
  const isSonHaiTemplate = isSonHaiV41 || isSonHaiV42 || isSonHaiV43
  const isTwoColumnTemplate = (!isClassic && !isAnhKhang && !isSonHaiV41) || isSonHaiV42 || isSonHaiV43
  const itemsPerPage = isSonHaiV41
    ? SONHAI_ONE_COLUMN_ITEMS_PER_PAGE
    : isSonHaiV42 || isSonHaiV43
      ? SONHAI_TWO_COLUMN_ITEMS_PER_PAGE
      : isTwoColumnTemplate
        ? TWO_COLUMN_ITEMS_PER_PAGE
        : DEFAULT_ITEMS_PER_PAGE
  const itemPages = chunkItems(items, itemsPerPage)

  return (
    <Document title={`Hóa đơn - ${storeName}`}>
      {itemPages.map((pageItems, pageIndex) => {
        const rows = Array.from(
          { length: Math.max(pageItems.length, itemsPerPage) },
          (_, rowIndex) => pageItems[rowIndex] ?? null
        )
        const pageNumber = pageIndex + 1
        const totalPages = itemPages.length
        const shopNameVariant = isClassic ? styles.shopNameClassic : isMinimal ? styles.shopNameMinimal : isAnhKhang ? styles.shopNameAnhKhang : undefined
        const titleVariant = isClassic ? styles.invoiceTitleClassic : isMinimal ? styles.invoiceTitleMinimal : isAnhKhang ? styles.invoiceTitleAnhKhang : undefined
        const customerInfoVariant = isMinimal ? styles.customerInfoMinimal : isAnhKhang ? styles.customerInfoAnhKhang : undefined
        const thVariant = isMinimal ? styles.thMinimal : isAnhKhang ? styles.thAnhKhang : undefined
        const footerVariant = isMinimal ? styles.footerMinimal : isAnhKhang ? styles.footerAnhKhang : undefined
        const totalRowVariant = isMinimal ? styles.totalRowMinimal : isAnhKhang ? styles.totalRowAnhKhang : undefined
        const totalLabelVariant = isMinimal ? styles.totalLabelMinimal : isAnhKhang ? styles.totalLabelAnhKhang : undefined
        const totalValueVariant = isMinimal ? styles.totalValueMinimal : undefined
        const metaRowVariant = isMinimal ? styles.metaRowMinimal : isAnhKhang ? styles.metaRowAnhKhang : undefined
        const metaTextVariant = isAnhKhang ? styles.metaTextAnhKhang : undefined
        const invoiceBoxStyle = isSonHaiV41
          ? [styles.invoice, styles.invoiceSonHai1]
          : isSonHaiV42
            ? [styles.invoice, styles.invoiceSonHai2]
            : isSonHaiV43
              ? [styles.invoice, styles.invoiceSonHai3]
              : styles.invoice
        const singleColumnInfoStyle = isClassic
          ? styles.classicInfoLine
          : isAnhKhang
            ? styles.companyMetaAnhKhang
            : undefined
        const sonhaiThVariant = isSonHaiV43 ? styles.thSonHaiGray : styles.thSonHaiDark
        const sonhaiTdVariant = isSonHaiV43 ? styles.tdSonHaiGray : styles.tdSonHaiLight

        return (
          <Page key={`page-${pageNumber}`} size="A4" style={styles.page}>
            <View style={invoiceBoxStyle}>
              {isSonHaiTemplate ? null : <View style={styles.header}>
                {isMinimal ? (
                  <View style={styles.headerMinimal}>
                    <View style={styles.headerMinimalCol}>
                      <Text style={[styles.shopName, styles.shopNameMinimal]}>{storeName}</Text>
                      {address ? <Text style={styles.companyMeta}>{address}</Text> : null}
                      {tagline ? <Text style={styles.companyMeta}>{tagline}</Text> : null}
                    </View>
                    <View style={styles.headerMinimalCol}>
                      {phone ? <Text style={[styles.companyMeta, styles.companyMetaStrong]}>ĐT: {phone}</Text> : null}
                      {bankName ? <Text style={styles.companyMeta}>NH: {bankName}</Text> : null}
                      {bankAccountNumber ? <Text style={styles.companyMeta}>STK: {bankAccountNumber}</Text> : null}
                      {bankAccountName ? <Text style={styles.companyMeta}>Chủ TK: {bankAccountName}</Text> : null}
                    </View>
                  </View>
                ) : isClassic || isAnhKhang ? (
                  <View style={styles.headerClassic}>
                    <Text style={shopNameVariant ? [styles.shopName, shopNameVariant] : styles.shopName}>{storeName}</Text>
                    {address ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>{address}</Text> : null}
                    {tagline ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>{tagline}</Text> : null}
                    {phone ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>SĐT: {phone}</Text> : null}
                    {isClassic && (bankName || bankAccountNumber || bankAccountName) ? (
                      <View style={[styles.classicBankBlock, { marginTop: 4 }]}>
                        {bankAccountNumber ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>Số tài khoản: {bankAccountNumber}</Text> : null}
                        {bankAccountName ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>Chủ tài khoản: {bankAccountName}</Text> : null}
                        {bankName ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>Ngân hàng: {bankName}</Text> : null}
                      </View>
                    ) : null}
                    {isAnhKhang && bankAccountNumber ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>Số tài khoản: {bankAccountNumber}</Text> : null}
                    {isAnhKhang && bankAccountName ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>Chủ tài khoản: {bankAccountName}</Text> : null}
                    {isAnhKhang && bankName ? <Text style={singleColumnInfoStyle ?? styles.shopLine}>Ngân hàng: {bankName}</Text> : null}
                  </View>
                ) : (
                  <View style={styles.headerTop}>
                    <View style={[styles.headerColumn, styles.headerColumnPrimary]}>
                      <Text style={styles.shopName}>{storeName}</Text>
                      {tagline ? <Text style={[styles.shopLine, styles.shopLineCompact]}>{tagline}</Text> : null}
                      {address ? <Text style={[styles.shopLine, styles.shopLineCompact]}>{address}</Text> : null}
                    </View>
                    <View style={[styles.headerColumn, styles.headerColumnSecondary]}>
                      {phone ? <Text style={[styles.shopLine, styles.shopLineCompact]}>SĐT: {phone}</Text> : null}
                      {bankName ? <Text style={[styles.shopLine, styles.shopLineCompact]}>Ngân hàng: {bankName}</Text> : null}
                      {bankAccountNumber ? <Text style={[styles.shopLine, styles.shopLineCompact]}>STK: {bankAccountNumber}</Text> : null}
                      {bankAccountName ? <Text style={[styles.shopLine, styles.shopLineCompact]}>Chủ TK: {bankAccountName}</Text> : null}
                    </View>
                  </View>
                )}
                <Text style={titleVariant ? [styles.invoiceTitle, titleVariant] : styles.invoiceTitle}>Hóa đơn bán lẻ</Text>
                {isAnhKhang ? (
                  <View style={styles.dateRowAnhKhang}>
                    <Text style={styles.dateTextAnhKhang}>
                      Ngày {createdAt.getDate()} tháng {createdAt.getMonth() + 1} năm {createdAt.getFullYear()}
                    </Text>
                    <Text style={styles.invoiceNumberAnhKhang}>Số: {orderNumber}</Text>
                  </View>
                ) : null}
              </View>}

              {isSonHaiV41 ? (
                <>
                  <View style={styles.sonhaiHeaderCenter}>
                    <Text style={styles.sonhaiName}>{storeName}</Text>
                    {tagline ? <Text style={styles.sonhaiInfo}>{tagline}</Text> : null}
                    {address ? <Text style={styles.sonhaiInfo}>{address}</Text> : null}
                    <View style={styles.sonhaiHeaderInline}>
                      {phone ? <Text style={[styles.sonhaiInfo, styles.sonhaiInfoStrong]}>SĐT: {phone}</Text> : null}
                      {(bankName || bankAccountNumber || bankAccountName) ? (
                        <Text style={styles.sonhaiInfo}>
                          {bankName || 'Ngân hàng'} · {bankAccountNumber || 'STK'} · {bankAccountName || 'Chủ TK'}
                        </Text>
                      ) : null}
                    </View>
                  </View>
                  <View style={styles.sonhaiTitleWrap}>
                    <Text style={styles.sonhaiTitle}>Hóa đơn bán hàng</Text>
                  </View>
                </>
              ) : null}

              {isSonHaiV42 ? (
                <>
                  <View style={[styles.sonhaiHeaderSplit, styles.sonhaiHeaderSplitPlain]}>
                    <View style={[styles.sonhaiHeaderSplitCell, styles.sonhaiHeaderSplitLeft]}>
                      <Text style={styles.sonhaiName}>{storeName}</Text>
                      {tagline ? <Text style={styles.sonhaiInfo}>{tagline}</Text> : null}
                      {address ? <Text style={styles.sonhaiInfo}>{address}</Text> : null}
                    </View>
                    <View style={[styles.sonhaiHeaderSplitCell, styles.sonhaiHeaderSplitRight]}>
                      {phone ? <Text style={[styles.sonhaiInfo, styles.sonhaiInfoStrong]}>SĐT: {phone}</Text> : null}
                      {(bankName || bankAccountNumber) ? <Text style={styles.sonhaiInfo}>{bankName || 'Ngân hàng'} · {bankAccountNumber || 'STK'}</Text> : null}
                      {bankAccountName ? <Text style={[styles.sonhaiInfo, styles.sonhaiInfoSubtle]}>CTK: {bankAccountName}</Text> : null}
                    </View>
                  </View>
                  <View style={styles.sonhaiTitleWrapWithBorder}>
                    <Text style={styles.sonhaiTitle}>Hóa đơn bán hàng</Text>
                    <View style={styles.sonhaiTitleUnderline} />
                  </View>
                </>
              ) : null}

              {isSonHaiV43 ? (
                <>
                  <View style={styles.sonhaiHeaderSplit}>
                    <View style={[styles.sonhaiHeaderSplitCell, styles.sonhaiHeaderSplitLeft]}>
                      <Text style={[styles.sonhaiName, styles.sonhaiNameCompact]}>{storeName}</Text>
                      {tagline ? <Text style={styles.sonhaiInfo}>{tagline}</Text> : null}
                      {address ? <Text style={styles.sonhaiInfo}>{address}</Text> : null}
                    </View>
                    <View style={[styles.sonhaiHeaderSplitCell, styles.sonhaiHeaderSplitRight]}>
                      {phone ? <Text style={[styles.sonhaiInfo, styles.sonhaiInfoStrong]}>SĐT: {phone}</Text> : null}
                      {(bankName || bankAccountNumber) ? <Text style={styles.sonhaiInfo}>{bankName || 'Ngân hàng'} · {bankAccountNumber || 'STK'}</Text> : null}
                      {bankAccountName ? <Text style={[styles.sonhaiInfo, styles.sonhaiInfoSubtle]}>CTK: {bankAccountName}</Text> : null}
                    </View>
                  </View>
                  <View style={styles.sonhaiTitleWrap}>
                    <Text style={styles.sonhaiTitle}>Hóa đơn bán hàng</Text>
                  </View>
                </>
              ) : null}

              <View style={isSonHaiTemplate ? styles.sonhaiCustomer : customerInfoVariant ? [styles.customerInfo, customerInfoVariant] : styles.customerInfo}>
                {isSonHaiTemplate ? (
                  <>
                    <View style={styles.sonhaiCustomerRow}>
                      <Text style={styles.sonhaiLabel}>Khách hàng:</Text>
                      <Text style={styles.sonhaiDots}>{customerName || ' '}</Text>
                      <Text style={[styles.sonhaiLabel, { marginLeft: 10 }]}>SĐT:</Text>
                      <Text style={styles.sonhaiPhoneDots}>{customerPhone || ' '}</Text>
                    </View>
                    <View style={styles.sonhaiCustomerRow}>
                      <Text style={styles.sonhaiLabel}>Địa chỉ:</Text>
                      <Text style={styles.sonhaiDots}>{customerAddress || ' '}</Text>
                    </View>
                  </>
                ) : null}
                {isSonHaiTemplate ? null : (
                isMinimal ? (
                  <View style={styles.customerInfoMinimalGrid}>
                    <View style={styles.customerFieldMinimal}>
                      <Text style={styles.label}>Khách hàng</Text>
                      <Text style={styles.lineMinimal}>{customerName || ' '}</Text>
                    </View>
                    <View style={styles.customerFieldMinimal}>
                      <Text style={styles.label}>SĐT</Text>
                      <Text style={styles.lineMinimal}>{customerPhone || ' '}</Text>
                    </View>
                    <View style={[styles.customerFieldMinimal, styles.customerFieldMinimalFull]}>
                      <Text style={styles.label}>Địa chỉ</Text>
                      <Text style={styles.lineMinimal}>{customerAddress || ' '}</Text>
                    </View>
                  </View>
                ) : isAnhKhang ? (
                  <>
                    <View style={styles.customerLineAnhKhang}>
                      <Text style={styles.label}>Khách hàng:</Text>
                      <Text style={styles.customerDotsAnhKhang}>{customerName || ' '}</Text>
                    </View>
                    <View style={styles.customerSplitAnhKhang}>
                      <View style={[styles.customerLineAnhKhang, styles.customerPartAnhKhangWide]}>
                        <Text style={styles.label}>Địa chỉ:</Text>
                        <Text style={styles.customerDotsAnhKhang}>{customerAddress || ' '}</Text>
                      </View>
                      <View style={[styles.customerLineAnhKhang, styles.customerPartAnhKhangNarrow]}>
                        <Text style={styles.label}>Điện thoại:</Text>
                        <Text style={styles.customerDotsAnhKhang}>{customerPhone || ' '}</Text>
                      </View>
                    </View>
                  </>
                ) : (
                  <>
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
                  </>
                )
                )}
              </View>

              <View style={styles.table}>
                <View style={styles.tableRow}>
                  {isAnhKhang ? (
                    <>
                      <Text style={thVariant ? [styles.th, styles.colIndexAnhKhang, thVariant] : [styles.th, styles.colIndexAnhKhang]}>{'STT'}</Text>
                      <Text style={thVariant ? [styles.th, styles.colNameAnhKhang, thVariant] : [styles.th, styles.colNameAnhKhang]}>{'Tên hàng & quy cách'}</Text>
                      <Text style={thVariant ? [styles.th, styles.colUnitAnhKhang, thVariant] : [styles.th, styles.colUnitAnhKhang]}>{'ĐVT'}</Text>
                      <Text style={thVariant ? [styles.th, styles.colQtyAnhKhang, thVariant] : [styles.th, styles.colQtyAnhKhang]}>{'S. lượng'}</Text>
                      <Text style={thVariant ? [styles.th, styles.colPriceAnhKhang, thVariant] : [styles.th, styles.colPriceAnhKhang]}>{'Đơn giá'}</Text>
                      <Text style={thVariant ? [styles.th, styles.colTotalAnhKhang, thVariant] : [styles.th, styles.colTotalAnhKhang]}>{'Thành tiền'}</Text>
                    </>
                  ) : isSonHaiTemplate ? (
                    <>
                      <Text style={[styles.th, styles.colIndex, sonhaiThVariant]}>STT</Text>
                      <Text style={[styles.th, styles.colName, sonhaiThVariant]}>Tên Hàng / Dịch Vụ</Text>
                      <Text style={[styles.th, styles.colQty, sonhaiThVariant]}>SL</Text>
                      <Text style={[styles.th, styles.colPrice, sonhaiThVariant]}>Đơn Giá</Text>
                      <Text style={[styles.th, styles.colTotal, sonhaiThVariant]}>Thành Tiền</Text>
                    </>
                  ) : (
                    <>
                      <Text style={thVariant ? [styles.th, styles.colIndex, thVariant] : [styles.th, styles.colIndex]}>TT</Text>
                      <Text style={thVariant ? [styles.th, styles.colName, thVariant] : [styles.th, styles.colName]}>Tên Hàng</Text>
                      <Text style={thVariant ? [styles.th, styles.colQty, thVariant] : [styles.th, styles.colQty]}>SL</Text>
                      <Text style={thVariant ? [styles.th, styles.colPrice, thVariant] : [styles.th, styles.colPrice]}>Đơn Giá</Text>
                      <Text style={thVariant ? [styles.th, styles.colTotal, thVariant] : [styles.th, styles.colTotal]}>Thành Tiền</Text>
                    </>
                  )}
                </View>

                {rows.map((item, rowIndex) => {
                  const serialNumber = pageIndex * itemsPerPage + rowIndex + 1
                  const stripedTdStyle = (isMinimal || isSonHaiTemplate) && rowIndex % 2 === 1 ? styles.tdStriped : undefined
                  const specialTdStyle = isAnhKhang ? styles.tdAnhKhang : isSonHaiTemplate ? sonhaiTdVariant : stripedTdStyle

                  return (
                    <View key={`${item?.id ?? 'empty'}-${pageIndex}-${rowIndex}`} style={styles.tableRow}>
                      {isAnhKhang ? (
                        <>
                          <Text style={specialTdStyle ? [styles.td, styles.colIndexAnhKhang, specialTdStyle] : [styles.td, styles.colIndexAnhKhang]}>{serialNumber}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colNameAnhKhang, specialTdStyle] : [styles.td, styles.colNameAnhKhang]}>{item?.name ?? ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colUnitAnhKhang, specialTdStyle] : [styles.td, styles.colUnitAnhKhang]}>{item?.unit ?? ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colQtyAnhKhang, specialTdStyle] : [styles.td, styles.colQtyAnhKhang]}>{item?.qty ?? ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colPriceAnhKhang, specialTdStyle] : [styles.td, styles.colPriceAnhKhang]}>{item ? FMT(item.price) : ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colTotalAnhKhang, specialTdStyle] : [styles.td, styles.colTotalAnhKhang]}>{item ? FMT(item.price * item.qty) : ' '}</Text>
                        </>
                      ) : isSonHaiTemplate ? (
                        <>
                          <Text style={rowIndex % 2 === 1 ? [styles.td, styles.colIndex, sonhaiTdVariant, styles.tdStriped] : [styles.td, styles.colIndex, sonhaiTdVariant]}>{serialNumber}</Text>
                          <Text style={rowIndex % 2 === 1 ? [styles.td, styles.colName, sonhaiTdVariant, styles.tdStriped] : [styles.td, styles.colName, sonhaiTdVariant]}>{item?.name ?? ' '}</Text>
                          <Text style={rowIndex % 2 === 1 ? [styles.td, styles.colQty, sonhaiTdVariant, styles.tdStriped] : [styles.td, styles.colQty, sonhaiTdVariant]}>{item?.qty ?? ' '}</Text>
                          <Text style={rowIndex % 2 === 1 ? [styles.td, styles.colPrice, sonhaiTdVariant, styles.tdStriped] : [styles.td, styles.colPrice, sonhaiTdVariant]}>{item ? FMT(item.price) : ' '}</Text>
                          <Text style={rowIndex % 2 === 1 ? [styles.td, styles.colTotal, sonhaiTdVariant, styles.tdStriped] : [styles.td, styles.colTotal, sonhaiTdVariant]}>{item ? FMT(item.price * item.qty) : ' '}</Text>
                        </>
                      ) : (
                        <>
                          <Text style={specialTdStyle ? [styles.td, styles.colIndex, specialTdStyle] : [styles.td, styles.colIndex]}>{serialNumber}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colName, specialTdStyle] : [styles.td, styles.colName]}>{item?.name ?? ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colQty, specialTdStyle] : [styles.td, styles.colQty]}>{item?.qty ?? ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colPrice, specialTdStyle] : [styles.td, styles.colPrice]}>{item ? FMT(item.price) : ' '}</Text>
                          <Text style={specialTdStyle ? [styles.td, styles.colTotal, specialTdStyle] : [styles.td, styles.colTotal]}>{item ? FMT(item.price * item.qty) : ' '}</Text>
                        </>
                      )}
                    </View>
                  )
                })}
              </View>

              <View style={isSonHaiTemplate ? [styles.footer, styles.footerSonHaiNone] : footerVariant ? [styles.footer, footerVariant] : styles.footer}>
                <View style={isSonHaiTemplate ? [styles.totalRow, isSonHaiV43 ? styles.thSonHaiGray : styles.thSonHaiDark] : totalRowVariant ? [styles.totalRow, totalRowVariant] : styles.totalRow}>
                  <Text style={isSonHaiTemplate ? [styles.totalLabel, { color: '#ffffff' }] : totalLabelVariant ? [styles.totalLabel, totalLabelVariant] : styles.totalLabel}>Tổng cộng</Text>
                  <Text style={isSonHaiTemplate ? [styles.totalValue, { color: '#ffffff' }] : totalValueVariant ? [styles.totalValue, totalValueVariant] : styles.totalValue}>{FMT(total)}</Text>
                </View>
              </View>

              <View style={styles.bottom}>
                {isSonHaiTemplate ? (
                  <View style={styles.sonhaiFooter}>
                    <Text style={styles.sonhaiFooterDate}>
                      Ngày      tháng      năm {createdAt.getFullYear()}
                    </Text>
                    <View style={styles.sonhaiFooterBody}>
                      <View style={styles.sonhaiSignatures}>
                        <View style={styles.sonhaiSigBlock}>
                          <Text style={styles.sonhaiSigTitle}>Khách hàng</Text>
                          <View style={styles.sonhaiSigSpace} />
                        </View>
                        <View style={styles.sonhaiSigBlock}>
                          <Text style={styles.sonhaiSigTitle}>Đại diện cửa hàng</Text>
                          <View style={styles.sonhaiSigSpace} />
                        </View>
                      </View>
                    </View>
                    {isSonHaiV42 || isSonHaiV43 ? <View style={styles.sonhaiBodyBottomBar} /> : null}
                  </View>
                ) : null}
                {isSonHaiTemplate ? null : (
                <View style={styles.signatures}>
                  <View style={styles.sigBlock}>
                    <View style={isAnhKhang ? [styles.sigInner, styles.sigInnerAnhKhang] : styles.sigInner}>
                      <Text style={isAnhKhang ? [styles.sigTitle, styles.sigTitleAnhKhang] : styles.sigTitle}>Khách hàng</Text>
                    </View>
                  </View>
                  <View style={styles.sigBlock}>
                    <View style={isAnhKhang ? [styles.sigInner, styles.sigInnerAnhKhang] : styles.sigInner}>
                      {!isAnhKhang ? (
                        <Text style={styles.sigDate}>
                          Ngày {createdAt.getDate()} Tháng {createdAt.getMonth() + 1} Năm {createdAt.getFullYear()}
                        </Text>
                      ) : null}
                      <Text style={isAnhKhang ? [styles.sigTitle, styles.sigTitleAnhKhang] : styles.sigTitle}>Đại diện cửa hàng</Text>
                    </View>
                  </View>
                </View>
                )}

                <View style={metaRowVariant ? [styles.metaRow, metaRowVariant] : styles.metaRow}>
                  <Text style={metaTextVariant ? [styles.metaText, metaTextVariant] : styles.metaText}>Mã đơn: {orderNumber}</Text>
                  <Text style={metaTextVariant ? [styles.metaText, metaTextVariant] : styles.metaText}>Trang {pageNumber}/{totalPages}</Text>
                </View>
              </View>
            </View>
          </Page>
        )
      })}
    </Document>
  )
}
