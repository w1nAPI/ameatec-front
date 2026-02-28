"use client";

import { useState, useEffect } from "react";
import { Button } from "../UI/Button";
import { AdminApi } from "@/app/api/admin/api-utils";
import { SessionsTabProps } from "./interface/sessions-tab-props.interface";
import { AdminWithSessions } from "./interface/admin-with-sessions.interface";
import { AxiosError } from "axios";
import { AdminSession } from "@/app/api/admin/interface/admin-session.interface";

export function SessionsTab({ token, setMessage }: SessionsTabProps) {
  const [admins, setAdmins] = useState<AdminWithSessions[]>([]);
  const [selectedAdmin, setSelectedAdmin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const loadSessions = async (): Promise<void> => {
    try {
      setLoading(true);

      const sessionResp: { adminId: string; sessions: AdminSession[] }[] =
        await AdminApi.getAllSessions(token);
      const allAdmins = await AdminApi.getAll(token);

      const mapped: AdminWithSessions[] = sessionResp
        .map((s) => {
          const adminInfo = allAdmins.find((a) => a.id === s.adminId);
          if (!adminInfo) return null;

          const updatedSessions: AdminSession[] = s.sessions.map((sess) => ({
            ...sess,
            remainingMs: new Date(sess.expiresAt).getTime() - Date.now(),
          }));

          return {
            id: s.adminId,
            name: adminInfo.name,
            email: adminInfo.email,
            sessions: updatedSessions,
          };
        })
        .filter((a): a is AdminWithSessions => a !== null);

      setAdmins(mapped);

      if (!selectedAdmin && mapped.length > 0) {
        setSelectedAdmin(mapped[0].id);
      }

      if (selectedAdmin && !mapped.find((a) => a.id === selectedAdmin)) {
        setSelectedAdmin(null);
      }
    } catch (err: unknown) { 
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка загрузки сессий");
      } else if (err instanceof Error) {
        setMessage(err.message || "Ошибка загрузки сессий");
      } else {
        setMessage("Ошибка загрузки сессий");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadSessions();
  }, [token]);

  const handleRevokeSession = async (adminId: string, tokenId: string) => {
    try {
      setLoading(true);
      await AdminApi.revokeSession(tokenId, token);
      setMessage("Сессия отозвана");
      await loadSessions();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка отзыва сессии");
      } else if (err instanceof Error) {
        setMessage(err.message || "Ошибка отзыва сессии");
      } else {
        setMessage("Ошибка отзыва сессии");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeAll = async (adminId: string) => {
    if (!confirm("Отозвать все сессии у этого админа?")) return;

    try {
      setLoading(true);
      await AdminApi.revokeAllForAdmin(adminId, token);
      setMessage("Все сессии отозваны");
      await loadSessions(); 
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка отзыва всех сессий");
      } else if (err instanceof Error) {
        setMessage(err.message || "Ошибка отзыва всех сессий");
      } else {
        setMessage("Ошибка отзыва всех сессий");
      }
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (ms: number) => {
    if (ms <= 0) return "Истекла";

    const totalSecs = Math.floor(ms / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hrs = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    let result = "";
    if (days > 0) result += `${days}д `;
    if (hrs > 0 || days > 0) result += `${hrs}ч `;
    result += `${mins}м ${secs}s`;

    return result;
  };

  const selectedAdminData = admins.find((a) => a.id === selectedAdmin);

  return (
    <div>
      {selectedAdminData && (
        <div className="p-3 border rounded-lg bg-gray-50 mb-4">
          <h4 className="font-medium mb-2">
            Сессии {selectedAdminData.name} ({selectedAdminData.email})
          </h4>

          <Button
            variant="outline"
            className="mb-2"
            onClick={() => handleRevokeAll(selectedAdminData.id)}
            disabled={loading || selectedAdminData.sessions.length === 0}
          >
            Отозвать все
          </Button>

          <div className="flex flex-col gap-2 max-h-[400px] overflow-auto">
            {selectedAdminData.sessions.map((s) => (
              <div
                key={s.tokenId}
                className="p-2 bg-white rounded flex justify-between items-center"
              >
                <div className="text-sm">
                  <div>
                    ID: <span className="font-medium">{s.tokenId}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Создано: {new Date(s.createdAt).toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    Истекает: {new Date(s.expiresAt).toLocaleString()} (
                    {formatTime(s.remainingMs - tick * 1000)})
                  </div>
                </div>
                <Button
                  variant="danger"
                  className="text-xs"
                  onClick={() =>
                    handleRevokeSession(selectedAdminData.id, s.tokenId)
                  }
                  disabled={loading}
                >
                  Отозвать
                </Button>
              </div>
            ))}
            {selectedAdminData.sessions.length === 0 && (
              <div className="text-gray-400 text-sm">Сессий нет</div>
            )}
          </div>
        </div>
      )}
      <div className="p-3 border rounded-lg bg-white">
        <div className="text-sm font-medium mb-2">Админы</div>
        <div className="flex flex-col gap-2">
          {admins.map((a) => (
            <button
              key={a.id}
              onClick={() => setSelectedAdmin(a.id)}
              className={`text-left p-2 rounded border ${
                selectedAdmin === a.id ? "border-black" : "border-gray-200"
              }`}
            >
              <div className="text-sm font-medium">{a.name}</div>
              <div className="text-xs text-gray-500">{a.email}</div>
            </button>
          ))}
          {admins.length === 0 && (
            <div className="text-gray-400 text-sm">Админов нет</div>
          )}
        </div>
      </div>
    </div>
  );
}
