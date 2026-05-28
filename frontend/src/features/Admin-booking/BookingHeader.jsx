import { useState } from "react";
import { useBookFilters } from "../../hooks/useBookFilters";
import Button from "../../ui/Button";
import InputSearch from "../../ui/InputSearch";
import Modal from "../../ui/Modal";
import Select from "../../ui/Select";
import { useProvider } from "../../Context/context";
import { useCategories } from "../Categories/useCategories";

function BookingHeader() {
  const { isModalOpen, setIsModalOpen, editId, setEditId } = useProvider();
  const [inputValue, setInputValue] = useState("");
  const { setSearch, setCategory } = useBookFilters();
  const { categories } = useCategories();

  function handleSearchChange(e) {
    const value = e.target.value;
    setInputValue(value);
    setSearch(value);
  }
  function handleCloseModal() {
    setIsModalOpen(false);
    setEditId(null);
  }

  return (
    <div className="bg-card flex items-center justify-between gap-12 rounded-xl border p-4 shadow">
      <form className="flex flex-1 gap-3">
        <InputSearch value={inputValue} onChange={handleSearchChange} />
        <Select onSelect={setCategory} categories={categories} />
      </form>

      <Button
        onClick={() => {
          setEditId(null);
          setIsModalOpen(true);
        }}
      >
        Add new
      </Button>

      {isModalOpen && <Modal onSetModal={handleCloseModal} editId={editId} />}
    </div>
  );
}
export default BookingHeader;
