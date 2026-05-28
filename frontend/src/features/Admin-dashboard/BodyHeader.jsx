import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";

import Button from "../../ui/Button";
import Modal from "../../ui/Modal";

function BodyHeader() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const current = searchParams.get("type") || "all";

  function handleParams(type) {
    searchParams.set("type", type);
    setSearchParams(searchParams);
  }

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-gary-800 text-xl font-semibold">
          Recent Transactions
        </h2>

        <p className="text-muted-foreground mt-1 text-xs">
          Latest stock-in and stock-out activity
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          isActive={current === "all"}
          onClick={() => handleParams("all")}
        >
          All
        </Button>

        <Button
          isActive={current === "stock-Out"}
          onClick={() => handleParams("stock-Out")}
        >
          Stock out
        </Button>

        <Button
          isActive={current === "stock-In"}
          onClick={() => handleParams("stock-In")}
        >
          Stock in
        </Button>

        <Button onClick={() => setIsModalOpen(true)}>
          <FaPlus />
          Add New Book
        </Button>
      </div>

      {isModalOpen && <Modal onSetModal={setIsModalOpen} />}
    </div>
  );
}

export default BodyHeader;
