import type { Invoice, InvoiceProps } from "../data/models";
import uploadDateIcon from "../assets/uploadDateIcon.svg";
import {
  MobileCard,
  StyledButton,
  StyledMenuItem,
  StyledPagination,
  StyledSelect,
} from "../styles/InvoiceTable.styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import eyeIcon from "../assets/eyeIcon.svg";

const InvoiceMobileTable = ({
  invoices,
  page,
  totalPages,
  onPageChange,
}: InvoiceProps) => {
  return (
    <div className="flex flex-col gap-3 mt-4">
      {invoices.map((inv: Invoice) => (
        <MobileCard key={inv.id}>
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="font-semibold">{inv.file_name}</span>
              <span className="text-sub-heading">{inv.vendor_name}</span>
            </div>
            <span
              className={`${inv.delivery_status === "Undelivered" ? "bg-[#7C7C7C] " : "bg-black"} py-1 font-medium text-white text-sm px-2 rounded-lg `}
            >
              {inv.delivery_status === "Undelivered"
                ? "No Received"
                : inv.delivery_status}
            </span>
          </div>

          <div className="flex flex-wrap mt-2">
            <div className="w-1/2">
              <span className="flex gap-2 text-table-heading text-sm items-baseline">
                <img src={uploadDateIcon} alt="Upload Date" /> Uploaded
              </span>
              <span className="font-medium text-sm">
                {new Date(inv.uploaded_date).toDateString()}
              </span>
            </div>
            <div className="w-1/2">
              <span className="flex gap-2 text-table-heading text-sm items-baseline">
                Invoice Value
              </span>
              <span className="font-medium text-sm">{inv.invoice_value}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-3">
            <h4 className="text-sm text-table-heading">Delivery Status</h4>
            <StyledSelect
              value={inv.delivery_status}
              size="small"
              IconComponent={KeyboardArrowDownIcon}
            >
              <StyledMenuItem value="Received">Received</StyledMenuItem>
              <StyledMenuItem value="Undelivered">Undelivered</StyledMenuItem>
            </StyledSelect>

            <StyledButton size="small" sx={{ mt: 1 }}>
              <img src={eyeIcon} alt="view details" /> View Details
            </StyledButton>
          </div>
        </MobileCard>
      ))}

      <StyledPagination
        count={totalPages}
        page={page}
        onChange={onPageChange}
      />
    </div>
  );
};

export default InvoiceMobileTable;
