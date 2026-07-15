"use client";
import { useState } from "react";
import { FaXmark } from "react-icons/fa6";

export function OrderButton({ label = "Order now", className = "button" }) {
  const [shown, setShown] = useState(false);
  return <><button className={className} onClick={() => setShown(true)}>{label}</button>{shown && <div className="toast" role="status">Call 012 359 958 to place your order.<button aria-label="Close" onClick={() => setShown(false)}><FaXmark/></button></div>}</>;
}
