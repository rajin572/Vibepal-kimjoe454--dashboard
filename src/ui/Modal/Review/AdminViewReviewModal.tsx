import { Modal, Rate } from "antd";
import { AllImages } from "../../../../public/images/AllImages";
import { ReviewType } from "../../../types/ReviewType";

interface AdminViewReviewModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: ReviewType | null;
}

const AdminViewReviewModal: React.FC<AdminViewReviewModalProps> = ({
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
      <div className="p-3 !text-base-color">
        <div className="">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-base-color text-start">
            User Feedback
          </h3>
          <div className="flex flex-col justify-center items-center gap-1 mt-5">
            {/* Avatar */}
            <img
              src={AllImages.profile}
              alt={currentRecord?.fullName}
              className="w-40 h-40 object-cover rounded"
            />
            <div className="text-base sm:text-lg lg:text-xl font-semibold mt-2">
              {currentRecord?.fullName}
            </div>
          </div>

          <div className="mt-8">
            <div className="text-lg  ">
              <div className="flex items-center  gap-2 mb-4">
                <span className="font-medium">Date :</span>
                <span className="text-justify pt-0 ">
                  {currentRecord?.date}
                </span>
              </div>
              <div className="flex items-center  gap-2 mb-4">
                <span className="font-medium">Rating :</span>
                <span className="text-justify pt-0 ">
                  <Rate disabled defaultValue={currentRecord?.rating} />
                </span>
              </div>
              <div className="flex items-start  gap-2 mb-4">
                <span className="font-medium text-nowrap">Review :</span>
                <span className="text-justify pt-0 ">
                  {currentRecord?.review}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default AdminViewReviewModal;
