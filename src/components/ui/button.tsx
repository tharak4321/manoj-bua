import React from "react";
export function Button({ children, className = "", ...props }: any) {
  return <button {...props} className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl ${className}`}>{children}</button>;
}
