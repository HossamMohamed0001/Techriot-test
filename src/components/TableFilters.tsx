import SearchIcon from "../assets/searchIcon.svg";

type Props = {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onFilterClick: (filter: string) => void;
};

const TableFilters = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onFilterClick,
}: Props) => {
  return (
    <div className="flex justify-between items-center mb-6 flex-wrap lg:flex-nowrap gap-4">
      <div className="relative w-full lg:w-[543px] order-1 lg:order-2">
        <img
          src={SearchIcon}
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
          alt="search"
        />
        <input
          type="text"
          placeholder="Search by invoice number or vendor"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-3 py-3 text-sm border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
        />
      </div>
      <div className="flex gap-8 justify-between items-center order-2 lg:order-1 w-full lg:w-auto">
        <h3 className="text-xs font-semibold font-main">Quick Filters:</h3>
        <div className="flex gap-4">
          <button
            onClick={() => onFilterClick("Received")}
            className={`cursor-pointer font-main !rounded-lg text-xs h-8 px-8 border ${
              statusFilter === "Received"
                ? "bg-black text-white border-black"
                : "bg-white !border-card-border"
            }`}
          >
            Received
          </button>
          <button
            onClick={() => onFilterClick("Undelivered")}
            className={`cursor-pointer font-main !rounded-lg text-xs h-8 px-8 border ${
              statusFilter === "Undelivered"
                ? "bg-black text-white border-black"
                : "bg-white !border-card-border"
            }`}
          >
            Undelivered
          </button>
        </div>
      </div>
    </div>
  );
};

export default TableFilters;
