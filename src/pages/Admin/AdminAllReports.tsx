import { useState } from "react";
import reportData from "../../../public/data/Reports";
import { ReviewType } from "../../types/ReviewType";
import AdminAllReportsTable from "../../ui/Tables/AdminAllReportsTable";
import ReuseSearchInput from "../../ui/Form/ReuseSearchInput";
import AdminViewReportModal from "../../ui/Modal/Reports/AdminViewReportModal";

const AdminAllReports = () => {
  const data = reportData;
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  console.log(searchText);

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
            Reports
          </p>
          <div className="h-fit">
            <ReuseSearchInput
              placeholder="Search ..."
              setSearch={setSearchText}
              setPage={setPage}
            />
          </div>
        </div>
        <AdminAllReportsTable
          data={data}
          loading={false}
          showViewModal={showViewUserModal}
          setPage={setPage}
          page={page}
          total={data.length}
          limit={limit}
        />
        <AdminViewReportModal
          isViewModalVisible={isViewModalVisible}
          handleCancel={handleCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default AdminAllReports;
