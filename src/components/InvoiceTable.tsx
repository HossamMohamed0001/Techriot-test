import { useMediaQuery } from "@mui/material";
import InvoiceMobileTable from "./InvoiceMobileTable";
import InvoiceDesktopTable from "./InvoiceDesktopTable";
import type { InvoiceProps } from "../data/models";

export default function InvoiceTable({
  invoices,
  page,
  totalPages,
  onPageChange,
}: InvoiceProps) {
  const isMobile = useMediaQuery("(max-width:768px)");
  if (isMobile) {
    return (
      <InvoiceMobileTable
        invoices={invoices}
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    );
  }
  return (
    <InvoiceDesktopTable
      invoices={invoices}
      page={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  );
}
