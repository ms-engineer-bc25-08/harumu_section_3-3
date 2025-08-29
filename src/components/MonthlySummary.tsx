import React from "react";
import type { Transaction } from "@/types";

type Props = { items: Transaction[] };

const MonthlySummary: React.FC<Props> = ({ items }) => {
  const byMonth = items.reduce<Record<string, number>>((acc, tx) => {
    const ym = tx.date.slice(0, 7);
    const delta = tx.type === "income" ? tx.amount : -tx.amount;
    acc[ym] = (acc[ym] ?? 0) + delta;
    return acc;
  }, {});

  const rows = Object.entries(byMonth).sort(([a], [b]) => (a < b ? 1 : -1));

  return (
    <div className="card">
      <h3>月次サマリー</h3>
      <table className="table">
        <thead>
          <tr><th>年月</th><th style={{ textAlign: "right" }}>差額</th></tr>
        </thead>
        <tbody>
          {rows.map(([ym, sum]) => (
            <tr key={ym}>
              <td>{ym}</td>
              <td style={{ textAlign: "right" }}>{sum.toLocaleString()}円</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MonthlySummary;
