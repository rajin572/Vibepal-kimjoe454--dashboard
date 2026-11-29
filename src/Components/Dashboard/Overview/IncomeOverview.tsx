import { useState } from "react";
import Bar_Chart from "../../Chart/BarChart";
import YearOption from "../../../utils/YearOption";

const IncomeOverview = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);

  console.log(year);
  return (
    <div className="w-full lg:w-1/2 p-3 bg-primary-color rounded-lg flex flex-col">
      <div className="flex justify-between text-base-color mt-4">
        <p className="text-2xl lg:text-3xl text-base-color font-bold mb-5">
          Income
        </p>
        <div>
          <YearOption currentYear={currentYear} setThisYear={setYear} />
        </div>
      </div>
      <div>
        <Bar_Chart />
      </div>
    </div>
  );
};

export default IncomeOverview;
