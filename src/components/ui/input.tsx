import React from "react";
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return <input {...rest} className={`w-full p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-200 ${className}`} />;
}
