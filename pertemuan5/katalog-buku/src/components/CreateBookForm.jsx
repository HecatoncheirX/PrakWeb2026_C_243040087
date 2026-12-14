"use client";

import { useRef, useState, useTransition } from "react";
import { createBook } from "@/app/actions";
import { BookFormFields } from "@/components/BookFormFields";

export function CreateBookForm() {
  const formRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData) {
    setFeedback(null);
    startTransition(async () => {
      const result = await createBook(formData);
      setFeedback(result);
      if (result.ok) {
        formRef.current?.reset();
      }
    });
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Tambah Buku Baru
          </h2>
          <p className="text-xs text-slate-500">
            Operasi CREATE melalui Server Action
          </p>
        </div>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
          CREATE
        </span>
      </div>

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <BookFormFields idPrefix="create" />

        {feedback && (
          <p
            role="status"
            className={`rounded-lg border px-3 py-2 text-xs font-medium ${
              feedback.ok
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {feedback.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Menyimpan ke Supabase..." : "Simpan ke Katalog"}
        </button>
      </form>
    </section>
  );
}
