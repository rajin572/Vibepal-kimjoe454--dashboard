import React from "react";

// Define the types for the props
interface ProfileTapProps {
  activeTab: "editProfile" | "changePassword"; // activeTab can be either "editProfile" or "changePassword"
  setActiveTab: (tab: "editProfile" | "changePassword") => void; // setActiveTab function updates activeTab
}

const ProfileTap: React.FC<ProfileTapProps> = ({ activeTab, setActiveTab }) => {
  const handleTabClick = (tab: "editProfile" | "changePassword") => {
    setActiveTab(tab);
  };

  return (
    <div className="flex mt-5 bg-primary-color w-fit p-1.5 rounded-lg">
      {/* Edit Profile Tab */}
      <button
        onClick={() => handleTabClick("editProfile")}
        className={`text-lg font-medium py-2  rounded !cursor-pointer ${
          activeTab === "editProfile"
            ? "bg-secondary-color text-base-color"
            : "text-base-color"
        }`}
      >
        <span className="px-4">Edit Profile</span>
      </button>

      {/* Change Password Tab */}
      <button
        onClick={() => handleTabClick("changePassword")}
        className={`text-lg font-medium py-2  rounded !cursor-pointer ${
          activeTab === "changePassword"
            ? "bg-secondary-color text-base-color"
            : "text-base-color"
        }`}
      >
        <span className="px-4">Change Password</span>
      </button>
    </div>
  );
};

export default ProfileTap;
