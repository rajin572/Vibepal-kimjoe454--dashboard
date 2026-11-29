import React from "react";
import { Space, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import ReuseTable from "../../utils/ReuseTable";
import { ITransactionType } from "../../types/TransactionType";

// Define the type for the props
interface TransactionTableProps {
  data: ITransactionType[]; // Replace `unknown` with the actual type of your data array
  loading: boolean;
  showViewModal: (record: ITransactionType) => void; // Function to handle viewing a user
  setPage: (page: number) => void; // Function to handle pagination
  page: number;
  total: number;
  limit: number;
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  data,
  loading,
  showViewModal,
  setPage,
  page,
  total,
  limit,
}) => {
  const columns = [
    {
      title: "UID",
      dataIndex: "uid",
      key: "uid",
      render: (_: unknown, __: unknown, index: number) =>
        page * limit - limit + index + 1,
    },
    { title: "User Name", dataIndex: "userName", key: "userName" },
    { title: "Event Name", dataIndex: "eventName", key: "eventName" },
    { title: "Amount", dataIndex: "Amount", key: "Amount" },
    {
      title: "Transaction ID",
      dataIndex: "TransactionId",
      key: "TransactionId",
    },
    { title: "Date", dataIndex: "Date", key: "Date" },
    {
      title: "Action",
      key: "action",
      render: (_: unknown, record: ITransactionType) => (
        <Space size="middle">
          {/* View Details Tooltip */}
          <Tooltip placement="right" title="View Details">
            <button
              className="!p-0 !bg-transparent !border-none !text-secondary-color cursor-pointer"
              onClick={() => showViewModal(record)}
            >
              <GoEye style={{ fontSize: "24px" }} />
            </button>
          </Tooltip>
        </Space>
      ),
      align: "center",
    },
  ];

  return (
    <ReuseTable
      columns={columns}
      data={data}
      loading={loading}
      setPage={setPage}
      total={total}
      limit={limit}
      page={page}
      keyValue={"email"}
    />
  );
};

export default TransactionTable;
