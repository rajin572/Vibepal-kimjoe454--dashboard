/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Form, Input, Typography } from "antd";

const ChangePassword = () => {
  const onFinish = (values: any) => {
    console.log("Success:", values);
    localStorage.removeItem("user_data");
    window.location.reload();
  };
  return (
    <div className="lg:w-[70%] my-20">
      <Form
        onFinish={onFinish}
        layout="vertical"
        className="bg-transparent w-full"
      >
        <Typography.Title level={4} style={{ color: "#fff" }}>
          Current password
        </Typography.Title>
        <Form.Item
          rules={[
            {
              required: true,
              message: "Please enter your current password!",
            },
          ]}
          name="currentPassword"
          className="text-white "
        >
          <Input.Password
            placeholder="Enter your password"
            className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
          />
        </Form.Item>
        <Typography.Title level={4} style={{ color: "#fff" }}>
          New password
        </Typography.Title>
        <Form.Item
          rules={[
            { required: true, message: "Please enter your new password!" },
          ]}
          name="newPassword"
          className="text-white"
        >
          <Input.Password
            placeholder="Enter your password"
            className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
          />
        </Form.Item>
        <Typography.Title level={4} style={{ color: "#fff" }}>
          Re-enter new Password
        </Typography.Title>
        <Form.Item
          name="reEnterPassword"
          className="text-white"
          rules={[
            { required: true, message: "Please confirm your password!" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("The two passwords that you entered do not match!")
                );
              },
            }),
          ]}
        >
          <Input.Password
            placeholder="Enter your password"
            className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
          />
        </Form.Item>

        <Form.Item>
          <Button
            className="!py-5 !px-8 !text-lg w-full text-center  !ring-0 rounded-md !bg-secondary-color !text-base-color border !border-secondary-color"
            htmlType="submit"
          >
            Change password
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ChangePassword;
