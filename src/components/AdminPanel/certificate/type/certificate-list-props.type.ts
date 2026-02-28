import { ResponseCertificate } from "@/app/api/certificate/interface/response-certificate.interface";

export interface CertificateListProps {
  certificates: ResponseCertificate[];
  onSelect: (certificate: ResponseCertificate) => void;
  refresh: () => Promise<void> | void;
  loading?: boolean;
}
