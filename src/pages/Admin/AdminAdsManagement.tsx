/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import AdsManagementData from "../../../public/data/AdsManagementData";
import ReuseSearchInput from "../../ui/Form/ReuseSearchInput";
import ReuseButton from "../../ui/Button/ReuseButton";
import { FiPlus } from "react-icons/fi";
import DeleteModal from "../../ui/Modal/DeleteModal";
import AdminAdsManagementTable from "../../ui/Tables/AdminAdsManagementTable";
import ViewAdsManagementModal from "../../ui/Modal/AdsManagement/ViewAdsManagement.Modal";
import AddAdsManagementModal from "../../ui/Modal/AdsManagement/AddAdsManagementModal";
import EditAdsManagementModal from "../../ui/Modal/AdsManagement/EditAdsManagementModal";

const AdminAdsManagement = () => {
  const data: any = AdsManagementData;
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  console.log(searchText, page);

  const limit = 10;

  const [currentRecord, setCurrentRecord] = useState<any | null>(null);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const showViewModal = (record: any) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (record: any) => {
    setCurrentRecord(record);
    setIsEditModalVisible(true);
  };

  const showDeleteModal = (record: any) => {
    setCurrentRecord(record);
    setIsDeleteModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setIsAddModalVisible(false);
    setIsEditModalVisible(false);
    setIsDeleteModalVisible(false);
    setCurrentRecord(null);
  };

  const handleDelete = (record: any) => {
    console.log(record);
  };

  return (
    <div className="min-h-[90vh] mx-3">
      <div className="flex justify-between items-center py-2 mb-5">
        <p className="text-xl sm:text-2xl lg:text-3xl text-base-color font-bold">
          Ads Management
        </p>
        <div className="h-fit">
          <ReuseSearchInput
            placeholder="Search ..."
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <ReuseButton
          onClick={showAddModal}
          variant="secondary"
          className="!w-fit ml-auto"
        >
          <FiPlus className="" /> Add New Ads
        </ReuseButton>
      </div>
      <div className="mt-10">
        <AdminAdsManagementTable
          data={data}
          loading={false}
          showViewModal={showViewModal}
          showEditModal={showEditModal}
          showDeleteModal={showDeleteModal}
          setPage={setPage}
          page={page}
          total={data.length}
          limit={limit}
        />
      </div>

      <ViewAdsManagementModal
        isViewModalVisible={isViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />

      <AddAdsManagementModal
        isViewModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <EditAdsManagementModal
        isViewModalVisible={isEditModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />

      <DeleteModal
        isDeleteModalVisible={isDeleteModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default AdminAdsManagement;
