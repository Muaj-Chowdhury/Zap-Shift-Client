// components/Loading.jsx
import Lottie from "lottie-react";
import loadingAnimation from "../../assets/animations/loading.json";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center">
      <Lottie
        animationData={loadingAnimation}
        loop={true}
        style={{ width: 500, height: 500 }}
      />
      <p className="text-7xl  font-semibold">Loading...</p>
    </div>
  );
}
