/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "antd";
import { AllImages } from "../../../../public/images/AllImages";
interface UserModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any | null;
}
const UserModal: React.FC<UserModalProps> = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[450px]"
    >
      <div className="p-2">
        <div className="text-base-color">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-base-color">
            User Details
          </h3>
          <div className="flex flex-col justify-center items-center gap-2 mt-5">
            {/* Avatar */}
            <img
              src={AllImages.profile}
              alt={currentRecord?.name}
              className="w-32 h-32 object-cover rounded"
            />
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-base-color">
              John Doe
            </h2>
          </div>

          <div className="my-5">
            <div className="text-xs sm:text-sm lg:text-base  mt-3">
              <div className="flex items-center justify-between border-b border-base-color py-2  gap-2 mb-2">
                <span className="font-semibold">Email:</span>
                <span>{currentRecord?.email}</span>
              </div>
              <div className="flex items-center justify-between border-b border-base-color py-2  gap-2 mb-2">
                <span className="font-semibold">Location:</span>
                <span>{currentRecord?.location || "George Town"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default UserModal;
