/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { UserData } from "../../../public/data/Users";
import ReuseSearchInput from "../../ui/Form/ReuseSearchInput";
import ReuseButton from "../../ui/Button/ReuseButton";
import { FiPlus } from "react-icons/fi";
import { AllImages } from "../../../public/images/AllImages";
import { MdDelete, MdEdit } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import DeleteModal from "../../ui/Modal/DeleteModal";
import { LuBadgeDollarSign, LuCalendarClock } from "react-icons/lu";
import AddEventModal from "../../ui/Modal/Events/AddEventModal";
import EditEventModal from "../../ui/Modal/Events/EditEventModal";
import ViewEventModal from "../../ui/Modal/Events/ViewEventModal";

const AdminAllEvents = () => {
  const data: any = UserData;
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  console.log(searchText, page);

  const limit = 10;

  const [currentRecord, setCurrentRecord] = useState<any | null>(null);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showViewModal = (record: any) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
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
    setIsViewModalVisible(false);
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
          Events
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
          <FiPlus className="" /> Add New Event
        </ReuseButton>
      </div>

      <div className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-5">
        {Array.from({ length: limit }).map((_: any, index: number) => (
          <div key={index} className="bg-primary-color p-2 rounded-xl">
            <img
              src={AllImages.cover}
              alt=""
              className="w-full h-60 object-cover rounded-lg"
            />
            <div className="pt-3">
              <div className="flex justify-between items-center">
                <p className="text-base sm:text-lg lg:text-xl text-base-color font-bold">
                  Underground Beats
                </p>
                <div className="flex items-center gap-1">
                  <MdEdit
                    onClick={() => showEditModal(data)}
                    className="size-5 cursor-pointer text-secondary-color"
                  />
                  <MdDelete
                    onClick={() => showDeleteModal(data)}
                    className="size-5 cursor-pointer text-error-color"
                  />
                </div>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-base-color font-medium mt-3 flex items-center gap-0.5">
                Join us for an unforgettable night of underground electronic
                beats. The city's hottest DJs will be spinning all night long.
              </p>
              <p className="text-xs sm:text-sm lg:text-base text-base-color mt-2 flex items-center gap-0.5 font-semibold">
                <LuBadgeDollarSign className="size-5" /> $25
              </p>
              <p className="text-xs sm:text-sm lg:text-base text-base-color mt-2 flex items-center gap-0.5 font-semibold">
                <IoLocationSharp className="size-5" /> Club Neon
              </p>
              <p className="text-xs sm:text-sm lg:text-base text-base-color mt-2 flex items-center gap-0.5 font-semibold">
                <LuCalendarClock className="size-5" /> 12 July • 9:00 PM-2:00 AM
              </p>
            </div>
            <ReuseButton
              onClick={() => showViewModal(data)}
              variant="secondary"
              className="mt-5"
            >
              View Participants
            </ReuseButton>
          </div>
        ))}
      </div>

      <AddEventModal
        isViewModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <EditEventModal
        isViewModalVisible={isEditModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <ViewEventModal
        isViewModalVisible={isViewModalVisible}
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

export default AdminAllEvents;
