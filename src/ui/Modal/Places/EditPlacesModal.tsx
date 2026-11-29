/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal } from "antd";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import ReuseButton from "../../Button/ReuseButton";
import ReuseUpload from "../../Form/ReuseUpload";

const inputStructure = [
  {
    name: "name",
    type: "text",
    inputType: "normal",
    label: "Place Name",
    placeholder: "Enter Place Name",
    labelClassName: "!font-semibold !text-secondary-color",
    rules: [{ required: true, message: "Place Name is required" }],
  },
  {
    name: "location",
    type: "text",
    inputType: "normal",
    label: "Location",
    placeholder: "Enter Location",
    labelClassName: "!font-semibold !text-secondary-color",
    rules: [{ required: true, message: "Location is required" }],
  },
];

interface AddPlacesModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any | null;
}

const AddPlacesModal: React.FC<AddPlacesModalProps> = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  console.log(currentRecord);
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log(values);
  };
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[600px]"
    >
      <div className="p-3 !text-base-color">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color text-start">
          Update Place
        </h3>
        <div className="mt-8">
          <ReusableForm handleFinish={onFinish} form={form}>
            {inputStructure.map((input, index) => (
              <ReuseInput
                key={index}
                name={input.name}
                Typolevel={5}
                inputType={input.inputType}
                type={input.type}
                label={input.label}
                placeholder={input.placeholder}
                labelClassName={input.labelClassName}
                inputClassName="!py-2.5"
                rules={input.rules}
              />
            ))}
            <ReuseUpload
              Typolevel={5}
              name="image"
              label="Upload Place Image"
              accept="image/*"
              maxCount={1}
              rules={[{ required: true, message: "Image is required" }]}
            />
            <ReuseButton htmlType="submit" variant="secondary" className="mt-5">
              Update Place
            </ReuseButton>
          </ReusableForm>
        </div>
      </div>
    </Modal>
  );
};

export default AddPlacesModal;
