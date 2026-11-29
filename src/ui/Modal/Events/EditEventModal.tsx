/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal } from "antd";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import ReuseButton from "../../Button/ReuseButton";
import ReuseUpload from "../../Form/ReuseUpload";
import ReuseSelect from "../../Form/ReuseSelect";
import ReuseDatePicker from "../../Form/ReuseDatePicker";
import ReuseTimePicker from "../../Form/ReuseTimePicker";
import { useState } from "react";
import { Dayjs } from "dayjs";

const inputStructure = [
  {
    name: "name",
    type: "text",
    inputType: "normal",
    label: "Place Name",
    placeholder: "Enter Place Name",
    labelClassName: "!text-base-color",
    rules: [{ required: true, message: "Place Name is required" }],
  },
  {
    name: "fee",
    type: "text",
    inputType: "normal",
    label: "Event Fee",
    placeholder: "Enter Event Fee",
    labelClassName: "!text-base-color",
    rules: [{ required: true, message: "Event Fee is required" }],
  },
  {
    name: "details",
    type: "text",
    inputType: "textarea",
    label: "Event Details",
    placeholder: "Enter Event Details",
    labelClassName: "!text-base-color",
    rules: [{ required: true, message: "Event Details is required" }],
  },
];

interface EditEventModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any | null;
}

const EditEventModal: React.FC<EditEventModalProps> = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  console.log(currentRecord);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);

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
          <ReusableForm
            handleFinish={onFinish}
            form={form}
            onValuesChange={(changedValues) => {
              if (changedValues.date) {
                setSelectedDate(changedValues.date);
                form.setFieldsValue({ time: null }); // Reset time when date changes
              }
            }}
          >
            <ReuseSelect
              Typolevel={5}
              name="location"
              label="Select Location"
              placeholder="Select Location"
              labelClassName="!text-base-color"
              rules={[{ required: true, message: "Location is required" }]}
              options={[
                { value: "1", label: "Location 1" },
                { value: "2", label: "Location 2" },
                { value: "3", label: "Location 3" },
              ]}
            />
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
            <ReuseDatePicker
              name="date"
              label="Event Date"
              labelClassName="!font-semibold"
              rules={[{ required: true, message: "Date is required" }]}
              placeholder="Select Date"
              format="MM-DD-YYYY"
            />

            <ReuseTimePicker
              name="time"
              date={selectedDate ? selectedDate.toISOString() : null}
              label="Event Time"
              labelClassName="!font-semibold"
              rules={[{ required: true, message: "Time is required" }]}
              placeholder="Select Time"
              disabled={!selectedDate}
            />

            <ReuseUpload
              Typolevel={5}
              name="image"
              label="Event Banner"
              accept="image/*"
              maxCount={1}
              rules={[{ required: true, message: "Image is required" }]}
            />
            <ReuseButton htmlType="submit" variant="secondary" className="mt-5">
              Update Event
            </ReuseButton>
          </ReusableForm>
        </div>
      </div>
    </Modal>
  );
};

export default EditEventModal;
