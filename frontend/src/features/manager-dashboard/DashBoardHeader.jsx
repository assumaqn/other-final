import { FaDownload, FaPlus } from "react-icons/fa";
import { TbReport } from "react-icons/tb";
import { useProvider } from "../../Context/context";
import Button from "../../ui/Button";
import Modal from "../../ui/Modal";

function DashBoardHeader() {
  const { isModalOpen, setIsModalOpen } = useProvider();
  return (
    <div className="item-center flex gap-2">
      <Button onClick={() => setIsModalOpen(true)}>
        <FaPlus size={12} />
        Add new
      </Button>
      <Button to="/manager/stock-in">
        <FaDownload size={12} />
        Add Stock
      </Button>
      <Button to="/manager/reports">
        <TbReport size={12} />
        Report
      </Button>
      {isModalOpen && <Modal onSetModal={() => setIsModalOpen(false)} />}
    </div>
  );
}

export default DashBoardHeader;
