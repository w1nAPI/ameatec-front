"use client";

import { OzonApi } from "@/app/api/ozon/OzonApi";
import { useState, useEffect } from "react";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export default function OzonAdminPage({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.HOLDER].includes(userRole);

  const [status, setStatus] = useState({
    products: null as boolean | null,
    prices: null as boolean | null,
    cronEnabled: null as boolean | null,
    cronToggle: null as boolean | null,
  });
  useEffect(() => {
    (async () => {
      const cron = await OzonApi.getCronStatus();
      setStatus((prev) => ({ ...prev, cronEnabled: cron.enabled }));
    })();
  }, []);
  const handleGetProducts = async () => {
    const ok = await OzonApi.getAll();
    setStatus((prev) => ({ ...prev, products: ok }));
  };
  const handleUpdatePrices = async () => {
    await OzonApi.updatePrices();
    setStatus((prev) => ({ ...prev, prices: true }));
  };
  const handleToggleCron = async () => {
    const ok = await OzonApi.toggleCron();
    setStatus((prev) => ({
      ...prev,
      cronToggle: ok.success,
      cronEnabled: ok.enabled,
    }));
  };
  const renderStatus = (s: boolean | null, labels: [string, string]) => {
    if (s === null) return "⏳";
    return s ? `🟢 ${labels[0]}` : `🔴 ${labels[1]}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 font-sans">
      {kingAdmin && (
        <>
          <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
            Админка Ozon
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
              <h2 className="text-xl font-semibold mb-4">
                Добавление новых продуктов
              </h2>
              <button
                onClick={handleGetProducts}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Получить
              </button>
              <p className="mt-3 text-lg">
                {renderStatus(status.products, ["Получено", "Не получено"])}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
              <h2 className="text-xl font-semibold mb-4">Обновить цены</h2>
              <button
                onClick={handleUpdatePrices}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Обновить
              </button>
              <p className="mt-3 text-lg">
                {renderStatus(status.prices, ["Отправлено", "Не отправлено"])}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
              <h2 className="text-xl font-semibold mb-4">Cron</h2>
              <button
                onClick={handleToggleCron}
                className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
              >
                {status.cronEnabled ? "Выключить" : "Включить"}
              </button>
              <p className="mt-3 text-lg">
                {renderStatus(status.cronToggle, ["Успешно", "Ошибка"])}
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
              <h2 className="text-xl font-semibold mb-4">Статус Cron</h2>
              <p className="mt-3 text-lg">
                {renderStatus(status.cronEnabled, ["Включен", "Выключен"])}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
