import React from "react";

type Props = { amount: number; type: "income" | "expense" };

const Amount: React.FC<Props> = ({ amount, type }) => {
  const sign = type === "income" ? "+" : "-";
  const color = type === "income" ? "text-green-600" : "text-red-600";
  return <span className={color}>{sign}{Math.abs(amount).toLocaleString()}円</span>;
};

export default Amount;
