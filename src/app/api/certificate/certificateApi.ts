import { certificateEndpoints } from "../config";
import { getAuthHeaders, getToken } from "../getAuthHeaders";
import { http } from "../http";
import { CreateCertificate } from "./interface/create-certificate.interface";
import { ResponseCertificate } from "./interface/response-certificate.interface";
import { UpdateCertificate } from "./interface/update-certificate.interface";

export const CertificateApi = {
  create: async (
    dto: CreateCertificate,
    file: File,
    token?: string,
  ): Promise<ResponseCertificate> => {
    const t = getToken(token);

    const formData = new FormData();
    formData.append("title", dto.title);
    formData.append("image", file);

    const { data } = await http.post(certificateEndpoints.create, formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  getAll: async (): Promise<ResponseCertificate[]> => {
    const { data } = await http.get(certificateEndpoints.getAll);
    return data;
  },

  getById: async (id: number | string): Promise<ResponseCertificate> => {
    const { data } = await http.get(certificateEndpoints.getById(id));
    return data;
  },

  update: async (
    id: number | string,
    dto: UpdateCertificate,
    file?: File,
    token?: string,
  ): Promise<ResponseCertificate> => {
    const t = getToken(token);

    const formData = new FormData();
    if (dto.title) formData.append("title", dto.title);
    if (file) formData.append("image", file);

    const { data } = await http.patch(
      certificateEndpoints.update(id),
      formData,
      {
        headers: {
          ...getAuthHeaders(t),
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return data;
  },

  delete: async (
    id: number | string,
    token?: string,
  ): Promise<ResponseCertificate> => {
    const t = getToken(token);

    const { data } = await http.delete(certificateEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });

    return data;
  },
};
