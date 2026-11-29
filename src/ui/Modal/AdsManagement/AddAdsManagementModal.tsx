/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal, Radio } from "antd";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import ReuseButton from "../../Button/ReuseButton";
import ReuseUpload from "../../Form/ReuseUpload";
import { useState } from "react";

const inputStructure = [
  {
    name: "link",
    type: "link",
    inputType: "normal",
    label: "Link",
    placeholder: "Enter Link",
    labelClassName: "!text-base-color",
    rules: [{ required: true, message: "Link is required" }],
  },
];

interface AddAdsManagementModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
}

const AddAdsManagementModal: React.FC<AddAdsManagementModalProps> = ({
  isViewModalVisible,
  handleCancel,
}) => {
  const [type, setType] = useState("Photo");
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
          Add New Ads
        </h3>
        <div className="mt-8">
          <ReusableForm handleFinish={onFinish} form={form}>
            <Form.Item name="type">
              <Radio.Group
                className="flex flex-col gap-2"
                defaultValue={type}
                onChange={(e) => {
                  setType(e.target.value);
                  form.setFieldValue("image", null);
                  form.setFieldValue("video", null);
                }}
              >
                <Radio value="Photo" className="!text-base-color !text-lg">
                  Photo
                </Radio>
                <Radio value="Video" className="!text-base-color !text-lg">
                  Video
                </Radio>
              </Radio.Group>
            </Form.Item>
            {type === "Photo" ? (
              <ReuseUpload
                Typolevel={5}
                name="image"
                label="Ads Image"
                accept="image/*"
                maxCount={1}
                buttonText="Upload Image"
                rules={[{ required: true, message: "Image is required" }]}
              />
            ) : (
              <ReuseUpload
                Typolevel={5}
                name="video"
                label="Ads Video"
                accept="video/*"
                maxCount={1}
                buttonText="Upload Video"
                rules={[{ required: true, message: "Video is required" }]}
              />
            )}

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

            <ReuseButton htmlType="submit" variant="secondary" className="mt-5">
              Add Ads
            </ReuseButton>
          </ReusableForm>
        </div>
      </div>
    </Modal>
  );
};

export default AddAdsManagementModal;
