import Area_Chart from "../../Chart/AreaChart";
import YearOption from "../../../utils/YearOption";
import { useState } from "react";

const UserOverview = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);

  console.log(year);
  return (
    <div className="w-full lg:w-1/2 p-3 bg-primary-color rounded-lg">
      <div className="flex justify-between text-base-color mt-4">
        <p className="text-2xl text-base-color lg:text-3xl font-bold mb-5">
          User Overview
        </p>
        <div className="flex items-center gap-2">
          <div>
            <YearOption currentYear={currentYear} setThisYear={setYear} />
          </div>
        </div>
      </div>
      <div>
        <Area_Chart />
      </div>
    </div>
  );
};

export default UserOverview;
