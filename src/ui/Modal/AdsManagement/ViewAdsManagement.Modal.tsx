/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "antd";
import { AllImages } from "../../../../public/images/AllImages";
import { Link } from "react-router-dom";

interface ViewAdsManagementModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any | null;
}

const ViewAdsManagementModal: React.FC<ViewAdsManagementModalProps> = ({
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
      <div className="mt-10">
        {currentRecord?.type === "Photo" ? (
          <img
            src={AllImages.cover}
            alt={currentRecord.banner}
            className="w-full h-auto object-cover rounded-md"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            src={"../../../public/video/video.mp4"}
            className="w-full h-auto object-cover rounded-md"
          />
        )}
        <div className="!text-base-color flex items-center gap-2 text-base sm:text-lg lg:text-xl mt-3">
          <p>Link:</p>
          <Link to={currentRecord?.link} className="!text-secondary-color">
            {currentRecord?.link}
          </Link>
        </div>
      </div>
    </Modal>
  );
};

export default ViewAdsManagementModal;
