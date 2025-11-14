export type TransactionType = 'income' | 'expense'

export interface Transaction  {
  id: string
  date: string
  type: TransactionType
  category: string
  amount: number
  note?: string
}