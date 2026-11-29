/* eslint-disable @typescript-eslint/no-explicit-any */
import { BarsOutlined, BellFilled } from "@ant-design/icons";
import { Dropdown } from "antd";
import { Link } from "react-router-dom";
import { AllImages } from "../../../public/images/AllImages";

const notifications = [
  {
    id: 1,
    message: "You have got a new notification",
    time: "Fri, 12:30pm",
  },
  {
    id: 2,
    message: "You have got a new notification",
    time: "Fri, 12:30pm",
  },
  {
    id: 3,
    message: "You have got a new notification",
    time: "Fri, 12:30pm",
  },
  {
    id: 4,
    message: "You have got a new notification",
    time: "Fri, 12:30pm",
  },
  {
    id: 5,
    message: "You have got a new notification",
    time: "Fri, 12:30pm",
  },
];

const Topbar = ({ collapsed, setCollapsed }: any) => {
  const user = JSON.parse(localStorage.getItem("user_data") || "null");

  const handleMenuClick = () => {
    setCollapsed(false);
  };

  const notificationMenu = (
    <div
      className="flex flex-col gap-4 w-full text-center bg-background-color p-4 rounded-lg"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
      onClick={handleMenuClick}
    >
      {notifications.map((notification) => (
        <div className="test-start" key={notification.id}>
          <div className="flex gap-2">
            <BellFilled className="!text-secondary-color" />
            <div className="flex flex-col items-start !text-base-color">
              <p>{notification.message}</p>
              <p className="!text-base-color/80">{notification.time}</p>
            </div>
          </div>
        </div>
      ))}
      <Link
        to={`/${user?.role}/notifications`}
        className="w-2/3 mx-auto !bg-secondary-color !text-base-color rounded h-8 py-1"
      >
        See More
      </Link>
    </div>
  );
  return (
    <div className="py-2 px-5  mx-auto flex justify-between gap-0 items-center bg-primary-color">
      <div className="flex items-center gap-2 text-primary-color ">
        <BarsOutlined
          onClick={() => setCollapsed(!collapsed)}
          className="text-3xl !text-secondary-color"
        />
      </div>
      <div className="flex items-center justify-center  gap-5">
        <Dropdown
          overlay={notificationMenu}
          trigger={["hover"]}
          placement="bottomRight"
          className="cursor-pointer"
        >
          <BellFilled
            shape="circle"
            className="bg-secondary-color py-[16px] px-1.5 text-xl rounded-full shadow h-4 font-bold !text-base-color border border-secondary-color"
          />
        </Dropdown>
        <Link to="profile">
          <div className="flex items-center justify-center gap-0 bg-white text-base-color rounded-full  p2  border border-secondary-color ">
            <img
              src={AllImages.profile}
              alt="profile_pic"
              style={{ width: "40px", height: "40px" }}
              className="rounded-full"
            />
          </div>
        </Link>
      </div>
    </div>
  );
};
export default Topbar;
