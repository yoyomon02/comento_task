
export interface ReceiptData {
  storeName: string;
  totalAmount: number;
  date: string;
}

export type ReceiptResultList = [string, number, string];

export enum ScanStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  SCANNING = 'SCANNING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
