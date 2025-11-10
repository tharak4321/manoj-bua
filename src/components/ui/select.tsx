import React from "react";
export function Select({ value, onChange, children, className = "" }: any) {
  return <select value={value} onChange={(e)=>onChange(e.target.value)} className={`border rounded-lg p-2 w-full ${className}`}>{children}</select>;
}
export function SelectItem({ value, children }: any) {
  return <option value={value}>{children}</option>;
}
