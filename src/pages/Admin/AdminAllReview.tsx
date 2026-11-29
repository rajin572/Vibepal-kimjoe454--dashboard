import { useState } from "react";
import reviewData from "../../../public/data/Review";
import AdminViewReviewModal from "../../ui/Modal/Review/AdminViewReviewModal";

import { ReviewType } from "../../types/ReviewType";
import AdminAllReviewTable from "../../ui/Tables/AdminAllReviewTable";

const AdminAllReview = () => {
  const data = reviewData;
  const [page, setPage] = useState(1);

  const limit = 12;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);

  const [currentRecord, setCurrentRecord] = useState<ReviewType | null>(null);

  const showViewUserModal = (record: ReviewType) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setCurrentRecord(null);
  };

  return (
    <div>
      <div className="min-h-[90vh] ">
        <div className="flex justify-between items-center mx-3 py-2 mb-5">
          <p className="text-xl sm:text-2xl lg:text-3xl text-base-color font-bold">
            Feedback
          </p>
        </div>
        <AdminAllReviewTable
          data={data}
          loading={false}
          showViewModal={showViewUserModal}
          setPage={setPage}
          page={page}
          total={data.length}
          limit={limit}
        />
        <AdminViewReviewModal
          isViewModalVisible={isViewModalVisible}
          handleCancel={handleCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default AdminAllReview;
