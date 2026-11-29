import { FiBell } from "react-icons/fi";
import { MdArrowBackIos } from "react-icons/md";

const notifications = [
  { id: 1, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 2, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 3, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 4, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 5, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 6, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 7, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 8, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 9, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 10, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 11, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 12, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 13, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 14, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 15, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 16, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 17, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 18, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 19, message: "You have got a new notification", time: "Fri, 12:30pm" },
  { id: 20, message: "You have got a new notification", time: "Fri, 12:30pm" },
];

const Notifications = () => {
  return (
    <div
      className=" bg-background-color  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <div className="flex items-center bg-secondary-color gap-1 py-3 px-5 mb-3 rounded-tl-xl rounded-tr-xl">
        <MdArrowBackIos
          className="text-xl sm:text-2xl lg:text-3xl text-base-color cursor-pointer"
          onClick={() => window.history.back()}
        />

        <h1 className="text-3xl font-bold text-base-color">Notification</h1>
      </div>
      <div className="px-4 sm:px-6 md:px-8 ">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="flex items-center space-x-3 p-2 border-b border-gray-300 last:border-none"
          >
            {/* Icon */}
            <div className="bg-secondary-color p-2 rounded-full">
              <FiBell className="text-base-color w-6 h-6" />
            </div>

            {/* Notification text */}
            <div className="flex flex-col">
              <span className="text-lg font-medium text-base-color">
                {notification.message}
              </span>
              <span className="text-sm text-base-color/80">
                {notification.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Notifications;
