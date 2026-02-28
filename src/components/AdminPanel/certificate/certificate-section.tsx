"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "../UI/Button";
import { ResponseCertificate } from "@/app/api/certificate/interface/response-certificate.interface";
import { CertificateCreateForm } from "./certificate-create-form";
import { CertificateList } from "./certificate-list";
import { CertificateUpdateForm } from "./certificate-update-form";
import { CertificateApi } from "@/app/api/certificate/certificateApi";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export function CertificateSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );
  const [certificates, setCertificates] = useState<ResponseCertificate[]>([]);
  const [selected, setSelected] = useState<ResponseCertificate | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const res = await CertificateApi.getAll();
      setCertificates(Array.isArray(res) ? res : []);
    } catch (e: unknown) {
      console.error("Ошибка загрузки сертификатов", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const handleMutated = async (closeForm = false) => {
    if (closeForm) setSelected(null);
    await refresh();
  };

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && (
        <CertificateCreateForm onCreated={() => handleMutated(false)} />
      )}

      {kingAdmin && (
        <>
          <CertificateList
            certificates={certificates}
            onSelect={(c) => setSelected(c)}
            refresh={refresh}
            loading={loading}
          />
          {selected && (
            <div>
              <CertificateUpdateForm
                certificate={selected}
                onUpdated={refresh}
                onDeleted={() => setSelected(null)}
              />
              <div className="flex justify-end mt-2">
                <Button onClick={() => setSelected(null)} variant="outline">
                  Закрыть редактирование
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
