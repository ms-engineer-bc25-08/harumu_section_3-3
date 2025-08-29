import React from "react";                 //（※ 繰り返し表示は map を使っていることを確認します）
import type { Transaction } from "@/types";
import TransactionRow from "./TransactionRow";

type Props = { items: Transaction[] };

const TransactionList: React.FC<Props> = ({ items }) => (
  <table className="table">
    <thead>
      <tr>
        <th>日付</th>
        <th>カテゴリ</th>
        <th>メモ</th>
        <th style={{ textAlign: "right" }}>金額</th>
        <th />
      </tr>
    </thead>
    <tbody>
      {items.map((tx) => (
        <TransactionRow key={tx.id} tx={tx} />
      ))}
    </tbody>
  </table>
);

export default TransactionList;
