"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function QuestionForm({
  onClose,
  defaultName,
}: {
  onClose?: () => void;
  defaultName?: string;
}) {
  const [name, setName] = useState(defaultName ?? "");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agree) {
      setResult("Вы должны согласиться с политикой конфиденциальности");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/send-question/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: contact, question: message }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult("Сообщение отправлено. Ожидайте ответ на указанный email.");
        setName(defaultName ?? "");
        setContact("");
        setMessage("");
        setAgree(false);
        onClose?.();
      } else {
        setResult(data?.error || "Ошибка отправки");
      }
    } catch (err) {
      console.error(err);
      setResult("Ошибка отправки");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white p-6 rounded-xl shadow-md max-w-md mx-auto transition-all duration-300 border border-gray-300"
    >
      <h3 className="text-2xl font-semibold mb-5 text-gray-900">
        Задать вопрос
      </h3>

      {result && (
        <p
          className={`mb-4 text-sm font-medium ${
            result.includes("ошибка") ? "text-red-600" : "text-gray-800"
          }`}
        >
          {result}
        </p>
      )}

      <input
        ref={nameRef}
        placeholder="Ваше имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-gray-400 px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-gray-700 transition placeholder-gray-500 text-gray-900"
        required
      />
      <input
        placeholder="Email или телефон"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        className="w-full rounded-lg border border-gray-400 px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-gray-700 transition placeholder-gray-500 text-gray-900"
        required
      />
      <textarea
        placeholder="Ваш вопрос"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        className="w-full rounded-lg border border-gray-400 px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-gray-700 transition placeholder-gray-500 text-gray-900 resize-none"
        required
      />

      <label className="flex items-center mb-6 text-sm text-gray-800 select-none">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="w-5 h-5 mr-3 rounded border-gray-500 focus:ring-2 focus:ring-gray-700 transition accent-black"
        />
        Нажимая кнопку «Отправить», я соглашаюсь с&nbsp;
        <Link
          href="/privacy"
          className="underline text-gray-900 hover:text-gray-700"
        >
          политикой конфиденциальности
        </Link>
      </label>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 rounded-xl bg-black hover:bg-gray-800 text-white font-semibold px-4 py-3 transition disabled:opacity-50 disabled:cursor-not-allowed justify-center"
        >
          {loading ? "Отправка..." : "Отправить вопрос"}
        </button>
        <button
          type="button"
          onClick={() => {
            setName(defaultName ?? "");
            setContact("");
            setMessage("");
            setAgree(false);
            setResult(null);
          }}
          className="flex-1 rounded-xl border border-gray-500 hover:border-gray-700 px-4 py-3 transition text-gray-900 font-semibold"
        >
          Очистить
        </button>
      </div>
    </form>
  );
}
