import { HiMiniUserGroup, HiMiniUsers } from "react-icons/hi2";
import { DollarCircleFilled } from "@ant-design/icons";

const OverviewCards = () => {
  const countData = [
    {
      id: 1,
      background: "#1a1a1a",
      name: "Total Users",
      icon: <HiMiniUserGroup className="size-6 text-secondary-color" />,
      count: 1000,
    },
    {
      id: 2,
      background: "#1a1a1a",
      name: "Active Users",
      icon: <HiMiniUsers className="size-6 text-secondary-color" />,
      count: 800,
    },
    {
      id: 3,
      background: "#1a1a1a",
      name: "Overall Earning",
      icon: <DollarCircleFilled className="!text-2xl !text-secondary-color" />,
      count: "10,000 UGX",
    },
  ];
  return (
    <div className="flex flex-row flex-wrap gap-1 lg:gap-3 mb-5 ">
      {/* Company  */}
      {countData.map((item) => (
        <div
          key={item.id}
          className={`flex rounded-2xl w-full my-2 lg:my-0 flex-1 border border-primary-color text-base-color p-6`}
          style={{
            backgroundColor: item.background,
          }}
        >
          <div className="!w-full">
            <div className="flex items-center justify-between w-full">
              <p className="text-xs sm:text-sm lg:text-base  font-semibold mb-1  tracking-tight w-full text-nowrap">
                {item.name}
              </p>
              <p>{item?.icon}</p>
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl  font-extrabold capitalize">
              {item.count}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OverviewCards;
