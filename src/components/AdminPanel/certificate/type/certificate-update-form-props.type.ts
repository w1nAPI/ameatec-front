import { ResponseCertificate } from "@/app/api/certificate/interface/response-certificate.interface";

export interface CertificateUpdateFormProps {
  certificate: ResponseCertificate;
  onUpdated: () => Promise<void> | void;
  onDeleted?: () => void;
}
