/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Form, Input, Typography, Upload } from "antd";
import { useState } from "react";
import { MdOutlineEdit } from "react-icons/md";
import { IoCameraOutline } from "react-icons/io5";
import { AllImages } from "../../../../public/images/AllImages";

const EditProfile = () => {
  const profileData = {
    fullname: "James Mitchell",
    email: "emily@gmail.com",
    address: "Vancouver, BC VG1Z4, Canada",
    contactNumber: "+99-01846875456",
  };

  const [imageUrl, setImageUrl] = useState(AllImages.profile);

  const handleImageUpload = (info: any) => {
    if (info.file.status === "removed") {
      setImageUrl(AllImages.profile); // Reset to null or fallback image
    } else {
      const file = info.file.originFileObj || info.file; // Handle the file object safely
      if (file) {
        setImageUrl(URL.createObjectURL(file)); // Set the preview URL of the selected image
      } else {
        console.error("No file selected or file object missing");
      }
    }
  };

  const onFinish = (values: any) => {
    console.log("Success:", values);
    console.log(imageUrl);
  };

  return (
    <div className=" lg:w-[70%]">
      <Form
        onFinish={onFinish}
        layout="vertical"
        className="bg-transparent py-10 text-base-color w-full "
      >
        <div className="mt-5 flex flex-col justify-start items-start gap-x-4">
          <div className=" relative">
            <img
              className="h-40 w-40 relative rounded-full border border-secondary-color/10 object-contain"
              src={imageUrl}
              alt=""
            />
            <Form.Item name="image">
              <Upload
                customRequest={(options) => {
                  setTimeout(() => {
                    if (options.onSuccess) {
                      options.onSuccess("ok");
                    }
                  }, 1000);
                }}
                onChange={handleImageUpload}
                maxCount={1}
                accept="image/*"
                listType="text"
                className="absolute -top-10 !right-3 text-end"
              >
                <Button
                  style={{
                    zIndex: 1,
                  }}
                  className=" !py-2 !px-2 w-fit h-fit shadow !border-none !rounded-full !bg-secondary-color !text-primary-color"
                >
                  <IoCameraOutline
                    className="w-5 h-5 !text-base-color"
                    style={{ color: "#19363D" }}
                  />
                </Button>
              </Upload>
            </Form.Item>
          </div>
          <p className="text-5xl font-semibold -mt-5 text-secondary-color">
            James Mitchell
          </p>
        </div>

        <div className=" text-white mt-5">
          <Typography.Title level={5} style={{ color: "#fff" }}>
            Email
          </Typography.Title>
          <Form.Item initialValue={profileData.email} name="email">
            <Input
              suffix={<MdOutlineEdit />}
              type="email"
              placeholder="Enter your email"
              className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
            />
          </Form.Item>
          <Typography.Title level={5} style={{ color: "#fff" }}>
            User Name
          </Typography.Title>
          <Form.Item initialValue={profileData.fullname} name="userName">
            <Input
              suffix={<MdOutlineEdit />}
              placeholder="Enter your Name"
              className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
            />
          </Form.Item>
          <Typography.Title level={5} style={{ color: "#fff" }}>
            Contact number
          </Typography.Title>
          <Form.Item
            initialValue={profileData.contactNumber}
            name="contactNumber"
          >
            <Input
              suffix={<MdOutlineEdit />}
              placeholder="Enter your Contact number"
              className="!py-1.5 !px-3 !text-lg !bg-primary-color border !border-input-color !text-base-color rounded-lg"
            />
          </Form.Item>
          <Form.Item>
            <Button
              className="!py-5 !px-8 !text-lg w-full text-center  !ring-0 rounded-md !bg-secondary-color !text-base-color border !border-secondary-color"
              htmlType="submit"
            >
              Save & Change
            </Button>
          </Form.Item>
        </div>
      </Form>
    </div>
  );
};
export default EditProfile;
