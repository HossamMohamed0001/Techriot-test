import {
  StyledButton,
  StyledMenuItem,
  StyledPagination,
  StyledSelect,
  StyledTableCell,
  StyledTableContainer,
} from "../styles/InvoiceTable.styles";
import { Table, TableBody, TableHead, TableRow } from "@mui/material";
import type { Invoice, InvoiceProps } from "../data/models";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import eyeIcon from "../assets/eyeIcon.svg";

const columns = [
  { id: "id", label: "Invoice ID", render: (inv: Invoice) => inv.id },
  {
    id: "file_name",
    label: "File Name",
    render: (inv: Invoice) => inv.file_name,
  },
  {
    id: "vendor_name",
    label: "Vendor",
    render: (inv: Invoice) => inv.vendor_name,
  },
  {
    id: "uploaded_date",
    label: "Upload Date",
    render: (inv: Invoice) => new Date(inv.uploaded_date).toDateString(),
  },
  {
    id: "invoice_value",
    label: "Invoice Value",
    render: (inv: Invoice) => inv.invoice_value,
  },
  {
    id: "delivery_status",
    label: "Delivery Status",
    render: (inv: Invoice) => (
      <StyledSelect
        value={inv.delivery_status}
        size="small"
        IconComponent={KeyboardArrowDownIcon}
      >
        <StyledMenuItem value="Received">Received</StyledMenuItem>
        <StyledMenuItem value="Undelivered">Undelivered</StyledMenuItem>
      </StyledSelect>
    ),
  },
  {
    id: "actions",
    label: "Actions",
    render: () => (
      <StyledButton size="small">
        <img src={eyeIcon} alt="view details" /> View Details
      </StyledButton>
    ),
  },
];

const InvoiceDesktopTable = ({
  invoices,
  page,
  totalPages,
  onPageChange,
}: InvoiceProps) => {
  return (
    <>
      <StyledTableContainer sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <StyledTableCell key={col.id}>{col.label}</StyledTableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                {columns.map((col) => (
                  <StyledTableCell key={col.id}>
                    {col.render(inv)}
                  </StyledTableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>

      <StyledPagination
        count={totalPages}
        page={page}
        onChange={onPageChange}
      />
    </>
  );
};

export default InvoiceDesktopTable;
