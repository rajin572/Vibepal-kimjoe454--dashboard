import { FadeLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className=" isolate aspect-video h-screen bg-background-color backdrop-blur w-full flex justify-center items-center">
      <FadeLoader color="#7d4af3" />
    </div>
  );
};

export default Loading;
