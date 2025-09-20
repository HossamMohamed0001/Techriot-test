// components/states/BoundaryWrapper.tsx
import React from "react";

type Props = {
  state?: "loading" | "error" | "empty";
  message?: string;
  onRetry?: () => void;
  children: React.ReactNode;
};

const StateBoundary = ({ state, message, onRetry, children }: Props) => {
  if (state === "loading") {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-sm font-main text-gray-500 animate-pulse">
          {message || "Loading..."}
        </p>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="flex flex-col justify-center items-center h-64 gap-3">
        <p className="text-sm font-main text-red-500">
          {message || "Something went wrong"}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 text-xs rounded-lg bg-black text-white font-main"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-sm font-main text-gray-400">
          {message || "No data available"}
        </p>
      </div>
    );
  }

  // ✅ Default: render children when no state
  return <>{children}</>;
};

export default StateBoundary;
