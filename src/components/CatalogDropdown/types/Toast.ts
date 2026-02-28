export interface ToastProps {
  message: string;
  visible: boolean;
  duration?: number; 
  onClose: () => void;
}
