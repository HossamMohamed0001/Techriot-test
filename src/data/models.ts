export interface Invoice {
  id: string;
  file_name: string;
  vendor_name: string;
  uploaded_date: string;
  invoice_value: string;
  delivery_status: string;
  status: string;
}

export interface InvoiceProps {
  invoices: Invoice[];
  page: number;
  totalPages: number;
  onPageChange: (_: unknown, newPage: number) => void;
}
