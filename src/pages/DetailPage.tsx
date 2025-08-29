// src/pages/DetailPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import type { Transaction } from "@/types";
import TransactionForm from "@/components/TransactionForm";
import { ENDPOINTS } from "@/lib/api";

const empty: Transaction = {
  id: "",
  date: "",
  category: "",
  type: "expense",
  amount: 0,
  memo: "",
};

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const isNew = !id; // /tx/new では :id が無いので undefined → 新規

  // new の場合は最初から空データ＆編集モード
  const [tx, setTx] = useState<Transaction | null>(isNew ? empty : null);
  const [edit, setEdit] = useState<boolean>(isNew);

  // 既存のときだけ API から取得
  useEffect(() => {
    if (!id) return; // isNew と同義
    (async () => {
      try {
        const res = await fetch(`${ENDPOINTS.transactions}/${id}`);
        setTx(res.ok ? await res.json() : null);
      } catch (e) {
        console.error(e);
        setTx(null);
      }
    })();
  }, [id]);

  // 保存（new=POST /transactions, 既存=PUT /transactions/:id）
  const handleSubmit = async (value: Transaction) => {
    if (isNew && !value.id) {
      alert("新規登録は ID を入力してください（例: tx-021）");
      return;
    }

    const url = isNew
      ? ENDPOINTS.transactions
      : `${ENDPOINTS.transactions}/${id}`;
    const method = isNew ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      alert(`保存に失敗しました: ${res.status}\n${msg}`);
      return;
    }

    nav("/"); // 保存後は一覧へ
  };

  // 読み込み中ガードは「既存のときだけ」
  if (!isNew && !tx) return <p>読み込み中…</p>;

  return (
    <div className="container">
      <button className="button mb-2" onClick={() => nav(-1)}>← 一覧へ</button>
      <h2 className="text-xl font-bold mb-4">{isNew ? "新規登録" : "取引詳細"}</h2>

      {edit ? (
        <TransactionForm
          initial={tx ?? empty}
          onSubmit={handleSubmit}
          submitLabel={isNew ? "登録する" : "更新する"}
        />
      ) : (
        <div className="space-y-1">
          <div>日付：{tx!.date}</div>
          <div>カテゴリ：{tx!.category}</div>
          <div>タイプ：{tx!.type}</div>
          <div>金額：{tx!.amount.toLocaleString()}円</div>
          <div>メモ：{tx!.memo}</div>
          <button className="button mt-3" onClick={() => setEdit(true)}>更新</button>
          <div className="mt-2">
            <Link className="button subtle" to="/tx/new">＋ 新規登録へ</Link>
          </div>
        </div>
      )}
    </div>
  );
}
