import React from "react";
export function Switch({ checked, onChange }: { checked: boolean, onChange: (v: boolean)=>void }) {
  return <input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)} />;
}
