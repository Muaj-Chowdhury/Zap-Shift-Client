// components/Forbidden.jsx
import { useNavigate } from "react-router";
import Lottie from "lottie-react";
import forbiddenAnimation from "../../assets/animations/error.json";

export default function Forbidden() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-6">
      <Lottie
        animationData={forbiddenAnimation}
        loop={true}
        style={{ width: 300, height: 300 }}
      />

      <h1 className="text-3xl font-bold">403 - Forbidden</h1>
      <p className="text-gray-600 text-center max-w-md">
        You don't have permission to access this page.
      </p>

      <div className="flex gap-4 mt-4">
        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Go to Home
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
