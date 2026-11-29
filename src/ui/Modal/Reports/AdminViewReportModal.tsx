import { Modal } from "antd";
import { ReviewType } from "../../../types/ReviewType";
import ReuseButton from "../../Button/ReuseButton";

interface AdminViewReportModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: ReviewType | null;
}

const AdminViewReportModal: React.FC<AdminViewReportModalProps> = ({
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
      className="lg:!w-[600px]"
    >
      <div className="p-3 !text-base-color">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color text-start">
          Reports Details
        </h3>
        <div className="bg-primary-color rounded-xl p-3 border border-base-color mt-5">
          <h4 className="text-base sm:text-lg lg:text-xl font-bold text-base-color text-start">
            Report information{" "}
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-5">
            <div>
              <p className="text-xs sm:text-sm lg:text-base font-bold">
                Reason
              </p>
              <h4 className="text-sm sm:text-base lg:text-lg  text-base-color text-start mt-1">
                Did not show up
              </h4>
            </div>
            <div>
              <p className="text-xs sm:text-sm lg:text-base font-bold">
                Date Reported
              </p>
              <h4 className="text-sm sm:text-base lg:text-lg mt-1 text-base-color text-start">
                June 10, 2025
              </h4>
            </div>
          </div>
        </div>
        <div className="bg-primary-color rounded-xl p-3 border border-base-color mt-5">
          <h4 className="text-base sm:text-lg lg:text-xl font-bold text-base-color text-start">
            Reports Details
          </h4>

          <h4 className="text-sm sm:text-base lg:text-lg mt-3 text-base-color text-start">
            Provider failed to show up for scheduled cleaning appointment
            without prior notice. Customer waited for 2 hours.
          </h4>
        </div>
        <div className="mt-10">
          <ReuseButton
            variant="secondary"
            className="!bg-success-color !border-success-color"
          >
            Mark as Resolved
          </ReuseButton>
        </div>
      </div>
    </Modal>
  );
};

export default AdminViewReportModal;
