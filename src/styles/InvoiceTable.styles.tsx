import styled from "@emotion/styled";
import {
  Button,
  MenuItem,
  Pagination,
  Select,
  TableCell,
  TableContainer,
} from "@mui/material";

export const StyledMenuItem = styled(MenuItem)(() => ({
  fontSize: "10px",
  fontWeight: 500,
  fontFamily: "var(--font-main)",
  padding: "6px 12px",
  "&.Mui-selected": {
    backgroundColor: "#E0E0E0",
    color: "#000",
  },
  "&:hover": {
    backgroundColor: "#F3F3F5",
  },
  "@media (max-width: 768px)": {
    fontSize: "14px",
  },
}));

export const StyledTableContainer = styled(TableContainer)(() => ({
  fontFamily: "Inter, sans-serif",
  boxShadow: "none",
  borderRadius: "8px",
  border: "1px solid #E5E5E5",
}));

export const StyledButton = styled(Button)({
  fontFamily: "var(--font-main)",
  boxShadow: "none",
  borderRadius: "8px",
  textTransform: "capitalize" as const,
  color: "#000",
  fontSize: "12px",
  fontWeight: 600,
  display: "flex",
  gap: "6px",
  alignItems: "center",
  "@media (max-width: 768px)": {
    border: "1px solid #E5E5E5",
  },
});

export const StyledTableCell = styled(TableCell)(() => ({
  borderBottom: "1px solid #e5e7eb",
  fontSize: "0.875rem",
  fontFamily: "var(--font-main)",
  "&.MuiTableCell-head": {
    fontWeight: 600,
    fontSize: "12px",
  },
  "&.MuiTableCell-body": {
    fontWeight: 500,
    fontSize: "12px",
  },
}));

export const MobileCard = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  padding: "16px",
  border: "1px solid #E5E5E5",
  borderRadius: "8px",
  fontFamily: "var(--font-main)",
  background: "#fff",
});

export const StyledSelect = styled(Select)({
  backgroundColor: "#F3F3F5",
  borderRadius: "8px",
  fontFamily: "var(--font-main)",
  fontWeight: 500,
  "& fieldset": { border: "none" },
  "& .MuiSelect-select": {
    paddingRight: "32px",
  },

  "@media (max-width:768px)": {
    fontSize: "14px",
    ".MuiSelect-icon": {
      color: "#000",
      right: "8px",
      fontSize: "18px",
    },
  },

  "@media (min-width:769px)": {
    fontSize: "10px",
    width: "120px",
    ".MuiSelect-icon": {
      color: "#A2A2A2",
      right: "8px",
      fontSize: "16px",
    },
  },
});

export const StyledPagination = styled(Pagination)(() => ({
  marginTop: "16px",
  marginBottom: "20px",
  display: "flex",
  justifyContent: "center",
}));
