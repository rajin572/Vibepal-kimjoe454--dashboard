/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "antd";
import ReuseTable from "../../../utils/ReuseTable";

interface ViewEventModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any | null;
  page?: number;
  limit?: number;
  total?: number;
}

const data = [
  {
    name: "John Doe",
    email: "g8oZD@example.com",
  },
  {
    name: "John Doe",
    email: "g8oZD@example.com",
  },
  {
    name: "John Doe",
    email: "g8oZD@example.com",
  },
];

const ViewEventModal: React.FC<ViewEventModalProps> = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
  page = 1,
  limit = 10,
}) => {
  const columns = [
    {
      title: "#UID",
      render: (_: unknown, __: unknown, index: number) =>
        page * limit - limit + index + 1,
      key: "uid",
      align: "center",
    },
    {
      title: "User Name",
      dataIndex: "name",
      key: "name",
      align: "center",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      align: "center",
    },
  ];

  console.log(currentRecord);
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[1000px]"
    >
      <div className="p-3 !text-base-color">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color text-start mb-10">
          Participants
        </h3>

        <ReuseTable
          columns={columns}
          data={data}
          loading={false}
          setPage={() => {}}
          total={5}
          limit={10}
          page={1}
          keyValue={"email"}
        />
      </div>
    </Modal>
  );
};

export default ViewEventModal;
