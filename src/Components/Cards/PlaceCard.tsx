/* eslint-disable @typescript-eslint/no-explicit-any */
import { AllImages } from "../../../public/images/AllImages";
import { MdDelete, MdEdit } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";

const PlaceCard = ({
  data,
  showEditModal,
  showDeleteModal,
}: {
  data: any;
  showEditModal: (data: any) => void;
  showDeleteModal: (data: any) => void;
}) => {
  return (
    <div className="bg-primary-color p-2 rounded-xl">
      <img
        src={AllImages.cover}
        alt=""
        className="w-full h-60 object-cover rounded-lg"
      />
      <div className="pt-3">
        <div className="flex justify-between items-center">
          <p className="text-base sm:text-lg lg:text-xl text-base-color font-bold">
            Club Neon
          </p>
          <div className="flex items-center gap-1">
            <MdEdit
              onClick={() => showEditModal(data)}
              className="size-5 cursor-pointer text-secondary-color"
            />
            <MdDelete
              onClick={() => showDeleteModal(data)}
              className="size-5 cursor-pointer text-error-color"
            />
          </div>
        </div>
        <p className="text-xs sm:text-sm lg:text-base text-base-color font-medium mt-3 flex items-center gap-0.5">
          <IoLocationSharp className="size-4" /> Club Neon
        </p>
      </div>
    </div>
  );
};

export default PlaceCard;
