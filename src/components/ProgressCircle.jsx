import React from "react";

const ProgressCircle = ({ progress }) => {
  const radius = 80;
  const strokeWidth = 14;
  const circumference = Math.PI * radius; // setengah lingkaran
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg
      width="200"
      height="120"
      viewBox="0 0 200 120"
      className="mx-auto block"
    >
      <defs>
        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* Background semi-circle */}
      <path
        d="M20,100 A80,80 0 0,1 180,100"
        fill="none"
        stroke="#2d2d2d"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Progress semi-circle */}
      <path
        d="M20,100 A80,80 0 0,1 180,100"
        fill="none"
        stroke="url(#progressGradient)"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />

      {/* Text */}
      <text
        x="100"
        y="95"
        textAnchor="middle"
        className="text-white font-bold"
        fontSize="20"
      >
        {progress}%
      </text>
    </svg>
  );
};

export default ProgressCircle;
