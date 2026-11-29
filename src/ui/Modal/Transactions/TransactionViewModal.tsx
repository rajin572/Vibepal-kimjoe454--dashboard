import { Modal } from "antd";
import { ITransactionType } from "../../../types/TransactionType";
interface TransactionViewModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: ITransactionType | null;
}
const TransactionViewModal: React.FC<TransactionViewModalProps> = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  console.log("currentRecord", currentRecord);
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[800px]"
    >
      <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-base-color text-start">
        Transaction Details{" "}
      </h3>
      <div className="p-5 !text-base-color">
        <div className="text-xs sm:text-sm lg:text-base  mt-3">
          <div className="flex items-center justify-between border-b border-input-color py-1  gap-2 mb-2">
            <span className="font-semibold">Date:</span>
            <span>23/02/2023</span>
          </div>
          <div className="flex items-center justify-between border-b border-input-color py-1  gap-2 mb-2">
            <span className="font-semibold">Transaction ID:</span>
            <span>TNX12094546</span>
          </div>
          <div className="flex items-center justify-between border-b border-input-color py-1  gap-2 mb-2">
            <span className="font-semibold">Payment Metod:</span>
            <span>Credit Card </span>
          </div>
          <div className="flex items-center justify-between pt-2  gap-2  !text-secondary-color">
            <span className="font-semibold">Earning:</span>
            <span>$100 </span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TransactionViewModal;
