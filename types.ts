
export interface Product {
  id: string;
  name: string;
  stock: number;
  price: number;
  lowStockThreshold: number;
}

export interface SaleItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Sale {
  id: string;
  items: SaleItem[];
  total: number;
  timestamp: Date;
}

export interface Debt {
  id:string;
  type: 'receivable' | 'payable';
  partyName: string;
  amount: number;
  dueDate: Date;
  paid: boolean;
}

export type View = 'dashboard' | 'sales' | 'inventory' | 'debts';
