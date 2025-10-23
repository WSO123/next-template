'use client';

import { useEffect } from 'react';
import { armsManager } from '@/lib/monitoring/arms';

/**
 * ARMS 监控初始化组件
 * 在根布局中使用，仅在客户端执行
 */
export function ARMSScript() {
  useEffect(() => {
    armsManager.initialize();
  }, []);

  return null;
}
