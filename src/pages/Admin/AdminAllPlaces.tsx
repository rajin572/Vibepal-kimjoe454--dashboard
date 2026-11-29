/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { UserData } from "../../../public/data/Users";
import ReuseSearchInput from "../../ui/Form/ReuseSearchInput";
import ReuseButton from "../../ui/Button/ReuseButton";
import { FiPlus } from "react-icons/fi";
import DeleteModal from "../../ui/Modal/DeleteModal";
import AddPlacesModal from "../../ui/Modal/Places/AddPlacesModal";
import EditPlacesModal from "../../ui/Modal/Places/EditPlacesModal";
import PlaceCard from "../../Components/Cards/PlaceCard";

const AdminAllPlaces = () => {
  const data: any = UserData;
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  console.log(searchText, page, data);

  const limit = 10;

  const [currentRecord, setCurrentRecord] = useState<any | null>(null);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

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
          Places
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
          <FiPlus className="" /> Add New Place
        </ReuseButton>
      </div>

      <div className="my-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {Array.from({ length: limit }).map((data: any, index: number) => (
          <PlaceCard
            key={index}
            data={data}
            showDeleteModal={showDeleteModal}
            showEditModal={showEditModal}
          />
        ))}
      </div>

      <AddPlacesModal
        isViewModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <EditPlacesModal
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

export default AdminAllPlaces;
