export interface ApiErrorShape {
  response?: {
    data?: {
      message?: string | string[];
      error?: string;
    };
  };
  message?: string;
}
