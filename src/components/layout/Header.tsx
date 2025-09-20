import UploadIcon from "../../assets/uploadIcon.svg";

const Header = () => {
  return (
    <header className="flex justify-between items-center px-8 md:px-16 py-3 shadow-navbar bg-bg-main">
      <h1 className="md:text-xl font-semibold font-main">Invoice Manager</h1>
      <button className=" font-main bg-black text-white px-4 py-2 rounded-lg flex items-center text-sm md:text-base gap-2 hover:bg-gray-800 cursor-pointer transition">
        <img src={UploadIcon} alt="upload invoice" /> Upload Invoice
      </button>
    </header>
  );
};

export default Header;
