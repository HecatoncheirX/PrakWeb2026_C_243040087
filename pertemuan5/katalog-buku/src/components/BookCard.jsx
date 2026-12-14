"use client";

import { useState, useTransition } from "react";
import {
  deleteBook,
  toggleBookAvailability,
  updateBook,
} from "@/app/actions";
import { BookFormFields } from "@/components/BookFormFields";

function formatCreatedAt(isoDate) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(isoDate));
}

export function BookCard({ book }) {
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isPending, startTransition] = useTransition();

  function handleUpdate(formData) {
    setFeedback(null);
    startTransition(async () => {
      const result = await updateBook(formData);
      if (result.ok) {
        setIsEditing(false);
      } else {
        setFeedback(result);
      }
    });
  }

  function handleToggleAvailability() {
    setFeedback(null);
    const formData = new FormData();
    formData.set("id", String(book.id));
    formData.set("nextAvailable", String(!book.isAvailable));

    startTransition(async () => {
      const result = await toggleBookAvailability(formData);
      if (!result.ok) {
        setFeedback(result);
      }
    });
  }

  function handleDelete() {
    setFeedback(null);
    const formData = new FormData();
    formData.set("id", String(book.id));

    startTransition(async () => {
      const result = await deleteBook(formData);
      if (!result.ok) {
        setFeedback(result);
        setConfirmDelete(false);
      }
    });
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300">
      {isEditing ? (
        <form action={handleUpdate} className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-semibold text-indigo-700">
              Edit Buku #{book.id} (UPDATE)
            </span>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setFeedback(null);
              }}
              className="text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              Tutup
            </button>
          </div>

          <input type="hidden" name="id" value={book.id} />
          <BookFormFields
            idPrefix={`edit-${book.id}`}
            defaults={{
              title: book.title,
              author: book.author,
              category: book.category,
              year: book.year,
              isAvailable: book.isAvailable,
            }}
          />

          {feedback && !feedback.ok && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {feedback.message}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {isPending ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                setIsEditing(false);
                setFeedback(null);
              }}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-600">
                #{book.id}
              </span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                {book.category}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                Terbit {book.year}
              </span>
            </div>

            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                book.isAvailable
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
              }`}
            >
              {book.isAvailable ? "Tersedia" : "Dipinjam"}
            </span>
          </div>

          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {book.title}
            </h3>
            <p className="text-sm text-slate-600">Penulis: {book.author}</p>
          </div>

          {feedback && !feedback.ok && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {feedback.message}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <span className="text-xs text-slate-400">
              Dicatat: {formatCreatedAt(book.createdAt)} WIB
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isPending}
                onClick={handleToggleAvailability}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
              >
                {book.isAvailable ? "Tandai Dipinjam" : "Tandai Tersedia"}
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  setConfirmDelete(false);
                  setIsEditing(true);
                }}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                Edit
              </button>

              {confirmDelete ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={handleDelete}
                    className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
                  >
                    {isPending ? "Menghapus..." : "Ya, Hapus"}
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setConfirmDelete(true)}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-60"
                >
                  Hapus
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
