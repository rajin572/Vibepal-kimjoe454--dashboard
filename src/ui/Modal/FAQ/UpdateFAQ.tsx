/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Collapse, ConfigProvider, Form, Input, Modal } from "antd";
import { useState } from "react";

// Define the shape of the FAQ record
interface UpdateFAQProps {
  isFaqUpdateModalOpen: boolean;
  handleCancelFaqUpdateModal: () => void;
  currentRecord: any;
}

const UpdateFAQ: React.FC<UpdateFAQProps> = ({
  isFaqUpdateModalOpen,
  handleCancelFaqUpdateModal,
  currentRecord,
}) => {
  const { Panel } = Collapse;
  const [activeKey, setActiveKey] = useState<string[]>(["0"]); // Track the active panel
  const [form] = Form.useForm(); // Create form instance

  // Function to save all Q/A pairs
  const handleOnSave = async (values: { question: string; answer: string }) => {
    console.log(values);
    // const toastId = toast.loading("Updating FAQ...");
    // try {
    //   const res = await updateFaq({ id: currentRecord._id, data: values });
    //   console.log(res);
    //   if (res?.data?.success) {
    //     toast.success("FAQ updated successfully", {
    //       id: toastId,
    //       duration: 2000,
    //     });
    //     form.resetFields();
    //     handleCancelFaqUpdateModal();
    //   }
    // } catch (error) {
    //   toast.error("Failed to update FAQ", { id: toastId, duration: 2000 });
    // }
  };

  return (
    <Modal
      open={isFaqUpdateModalOpen}
      onCancel={() => handleCancelFaqUpdateModal()}
      footer={null}
      width={800}
    >
      <div className="p-2 rounded flex flex-col gap-5 w-full ">
        <div>
          <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold py-4 text-base-color">
            Update FAQ
          </h1>
        </div>
        {/* Q/A Portions */}
        <ConfigProvider
          theme={{
            components: {
              Collapse: {
                colorTextHeading: "#fff",
                colorBorder: "#222222",
                colorText: "#222222",
                borderRadiusLG: 0,
                headerPadding: "12px 20px",
                contentBg: "#222222",
                headerBg: "rgb(255,255,255)",
              },
            },
          }}
        >
          <Form form={form} onFinish={handleOnSave}>
            <Collapse
              accordion
              activeKey={activeKey}
              onChange={setActiveKey}
              className="bg-primary-color"
            >
              <Panel
                header={`Question`}
                key="faq"
                className="!text-base-color bg-primary-color flex flex-col gap-1"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-3">
                    <p className="text-base-color text-xl font-medium">{`Question`}</p>
                    <Form.Item
                      name="question"
                      initialValue={currentRecord.question}
                      rules={[
                        {
                          required: true,
                          message: "Please input the question!",
                        },
                      ]}
                    >
                      <Input
                        placeholder="Type your question"
                        className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
                      />
                    </Form.Item>
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className="text-base-color text-xl font-medium">
                      Answer
                    </p>
                    <Form.Item
                      name="answer"
                      initialValue={currentRecord.answer}
                      rules={[
                        {
                          required: true,
                          message: "Please input the answer!",
                        },
                      ]}
                    >
                      <Input.TextArea
                        rows={4}
                        placeholder="Type your answer"
                        className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
                      />
                    </Form.Item>
                  </div>
                </div>
              </Panel>
            </Collapse>
            <div>
              <Button
                block
                htmlType="submit"
                style={{
                  padding: "1px",
                  fontSize: "24px",
                  fontWeight: "500",
                  height: "40px",
                  border: "none",
                }}
                className="!mt-10 !bg-secondary-color !text-base-color"
              >
                Save
              </Button>
            </div>
          </Form>
        </ConfigProvider>
      </div>
    </Modal>
  );
};

export default UpdateFAQ;
