/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import AllUserTable from "../../../ui/Tables/UserTable";
import UserModal from "../../../ui/Modal/User/UserModal";
import BlockModal from "../../../ui/Modal/BlockModal";
import UnblockModal from "../../../ui/Modal/UnblockModal";
import { UserData } from "../../../../public/data/Users";
const RecentUser = () => {
  const recentUserData: any = UserData.slice(0, 6);

  const [isRecentUserViewModalVisible, setIsRecentUserViewModalVisible] =
    useState(false);
  const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const showViewUserModal = (record: any) => {
    setCurrentRecord(record);
    setIsRecentUserViewModalVisible(true);
  };

  const showBlockModal = (record: any) => {
    setCurrentRecord(record);
    setIsBlockModalVisible(true);
  };
  const showUnblockModal = (record: any) => {
    setCurrentRecord(record);
    setIsUnblockModalVisible(true);
  };

  const handleCancel = () => {
    setIsRecentUserViewModalVisible(false);
    setIsBlockModalVisible(false);
    setIsUnblockModalVisible(false);
    setCurrentRecord(null);
  };

  const handleBlock = (record: any) => {
    handleCancel();
    console.log(record);
  };

  const handleUnblock = (record: any) => {
    handleCancel();
    console.log(record);
  };
  return (
    <div className="mt-10 ">
      <div className="flex justify-between items-center mx-3 py-2">
        <p className="text-2xl text-base-color lg:text-3xl font-bold mb-5">
          Recent Users
        </p>
      </div>

      <AllUserTable
        data={recentUserData}
        loading={false}
        showViewModal={showViewUserModal}
        showBlockModal={showBlockModal}
        showUnblockModal={showUnblockModal}
        setPage={() => {}}
        page={1}
        total={0}
        limit={0}

        // showViewModal={showViewUserModal}
        // showBlockModal={showBlockModal}
        // showUnblockModal={showUnblockModal}
      />
      <UserModal
        isViewModalVisible={isRecentUserViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <BlockModal
        isBlockModalVisible={isBlockModalVisible}
        handleCancel={handleCancel}
        handleBlock={handleBlock}
        currentRecord={currentRecord}
      />
      <UnblockModal
        isUnblockModalVisible={isUnblockModalVisible}
        handleCancel={handleCancel}
        handleUnblock={handleUnblock}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default RecentUser;
