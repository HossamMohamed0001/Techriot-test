import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import InvoiceTable from "./InvoiceTable";
import StateBoundary from "./common/StateBoundary";
import type { Invoice } from "../data/models";
import TableFilters from "./TableFilters";

const Invoices = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const rowsPerPage = 10;

  const fetchInvoices = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(
        "https://mocki.io/v1/7ed3339a-68c5-4f9e-9835-8eac10716b52"
      );
      setInvoices(data.invoices);
    } catch {
      setError("Failed to load invoices. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const filteredInvoices = useMemo(() => {
    let result = invoices;

    if (statusFilter) {
      result = result.filter((inv) => inv.delivery_status === statusFilter);
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (inv) =>
          inv.id.toLowerCase().includes(lower) ||
          inv.vendor_name.toLowerCase().includes(lower)
      );
    }

    return result;
  }, [statusFilter, searchTerm, invoices]);

  useEffect(() => {
    setPage(1);
  }, [statusFilter, searchTerm]);

  const totalPages = Math.ceil(filteredInvoices.length / rowsPerPage);
  const paginatedInvoices = filteredInvoices.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleFilterClick = (filter: string) => {
    setStatusFilter((prev) => (prev === filter ? "" : filter));
  };

  const isEmpty = !loading && !error && filteredInvoices.length === 0;

  return (
    <>
      <div className="flex justify-between items-center my-10">
        <h1 className="text-2xl font-bold font-main">Invoices</h1>
        <span className="text-sm font-main text-black/50">
          {filteredInvoices.length} invoices
        </span>
      </div>

      <StateBoundary
        state={loading ? "loading" : error ? "error" : undefined}
        message={loading ? "Loading invoices..." : (error ?? "")}
        onRetry={error ? fetchInvoices : undefined}
      >
        <TableFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onFilterClick={handleFilterClick}
        />

        <StateBoundary
          state={isEmpty ? "empty" : undefined}
          message="No invoices match your filters/search."
        >
          <InvoiceTable
            invoices={paginatedInvoices}
            page={page}
            totalPages={totalPages}
            onPageChange={(_, newPage) => setPage(newPage)}
          />
        </StateBoundary>
      </StateBoundary>
    </>
  );
};

export default Invoices;
