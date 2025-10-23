declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_API_URL: string;
    NEXT_PUBLIC_CDN_URL: string;
    NEXT_PUBLIC_BASE_URL: string;
    NEXT_PUBLIC_ENV: 'development' | 'production';
    NEXT_PUBLIC_ARMS_PID?: string; // ARMS 监控 PID（生产环境必填）
    NODE_ENV: 'development' | 'production' | 'test';
  }
}
