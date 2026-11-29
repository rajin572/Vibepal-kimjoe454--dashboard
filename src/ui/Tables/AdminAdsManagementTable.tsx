/* eslint-disable @typescript-eslint/no-explicit-any */
import { Space, Tag, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import ReuseTable from "../../utils/ReuseTable";
import { MdDelete, MdEdit } from "react-icons/md";
import { AllImages } from "../../../public/images/AllImages";

interface AdminAdsManagementTableProps {
  data: any[];
  loading: boolean;
  showViewModal: (record: any) => void;
  showEditModal: (record: any) => void;
  showDeleteModal: (record: any) => void;
  setPage: (page: number) => void;
  page: number;
  total: number;
  limit: number;
}

// Explicitly define AdminAdsManagementTable as a functional component
const AdminAdsManagementTable: React.FC<AdminAdsManagementTableProps> = ({
  data,
  loading,
  showViewModal,
  showEditModal,
  showDeleteModal,
  setPage,
  page,
  total,
  limit,
}) => {
  const columns = [
    {
      title: "#UID",
      render: (_: unknown, __: unknown, index: number) => index + 1,
      key: "_id",
    },
    {
      title: "Banner",
      dataIndex: "banner",
      key: "banner",
      render: (_: unknown, record: any) => {
        return record?.type === "Photo" ? (
          <img
            src={AllImages.cover}
            alt={record.banner}
            className="w-40 h-20 object-cover rounded-md"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            src={"../../../public/video/video.mp4"}
            className="w-40 h-20 object-cover rounded-md"
          />
        );
      },
    },
    { title: "Link", dataIndex: "link", key: "link" },
    { title: "Type", dataIndex: "type", key: "type" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        return (
          <Tag color={status === "Active" ? "green" : "red"}>{status}</Tag>
        );
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_: unknown, record: any) => (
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
          <Tooltip placement="right" title="Update">
            <button
              className="!p-0 !bg-transparent !border-none !text-secondary-color cursor-pointer"
              onClick={() => showEditModal(record)}
            >
              <MdEdit style={{ fontSize: "24px" }} />
            </button>
          </Tooltip>
          <Tooltip placement="right" title="Delete">
            <button
              className="!p-0 !bg-transparent !border-none !text-error-color cursor-pointer"
              onClick={() => showDeleteModal(record)}
            >
              <MdDelete style={{ fontSize: "24px" }} />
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

export default AdminAdsManagementTable;
