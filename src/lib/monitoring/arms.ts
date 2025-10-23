/**
 * 阿里云 ARMS 前端监控配置
 * 官方文档：https://help.aliyun.com/document_detail/106086.html
 */

import ArmsRum from '@arms/rum-browser';
import type { IBrowserConfig } from '@arms/rum-browser/lib/types/client';

const { NEXT_PUBLIC_ENV, NEXT_PUBLIC_API_URL, NEXT_PUBLIC_ARMS_PID } =
  process.env;

const ARMS_CONFIG = {
  // 允许初始化 ARMS 的环境
  allowedEnvs: ['production'] as string[],

  // ARMS 上报地址
  endpoint: 'https://arms-retcode.aliyuncs.com/r.png?',

  // ARMS 环境标识
  env: 'prod' as const,

  // SPA 路由模式
  spaMode: 'history' as const,

  // 链路追踪配置
  tracing: {
    enable: true,
    // 支持的追踪协议
    propagatorTypes: ['tracecontext', 'b3'] as ('tracecontext' | 'b3')[],
  },
};

/**
 * ARMS 配置管理器
 */
class ArmsConfigManager {
  private static instance: ArmsConfigManager;
  private isInitialized = false;
  private currentUserId?: string;

  private constructor() {}

  static getInstance(): ArmsConfigManager {
    if (!ArmsConfigManager.instance) {
      ArmsConfigManager.instance = new ArmsConfigManager();
    }
    return ArmsConfigManager.instance;
  }

  /**
   * 初始化 ARMS 监控
   */
  async initialize() {
    // 避免重复初始化（React Strict Mode 会导致 useEffect 执行两次）
    if (this.isInitialized) {
      return;
    }

    // 标记为已初始化，防止并发调用
    this.isInitialized = true;

    // 只在生产环境初始化
    if (!this.shouldInitialize()) {
      // eslint-disable-next-line no-console
      console.log('[ARMS] 当前环境跳过初始化');
      return;
    }

    // 检查配置
    if (!NEXT_PUBLIC_ARMS_PID) {
      // eslint-disable-next-line no-console
      console.warn('[ARMS] 缺少 NEXT_PUBLIC_ARMS_PID 环境变量');
      return;
    }

    // eslint-disable-next-line no-console
    console.log('[ARMS] 开始初始化');
    await this.initializeArms();
  }

  private shouldInitialize(): boolean {
    return ARMS_CONFIG.allowedEnvs.includes(NEXT_PUBLIC_ENV || '');
  }

  private async initializeArms() {
    try {
      const armsConfig: IBrowserConfig = {
        pid: NEXT_PUBLIC_ARMS_PID!,
        endpoint: ARMS_CONFIG.endpoint,
        env: ARMS_CONFIG.env,
        spaMode: ARMS_CONFIG.spaMode,

        // 如果已经有用户信息，初始化时就设置
        ...(this.currentUserId && {
          user: { name: this.currentUserId },
        }),

        // 链路追踪
        tracing: {
          enable: ARMS_CONFIG.tracing.enable,
          allowedUrls: [
            {
              match: NEXT_PUBLIC_API_URL!,
              propagatorTypes: ARMS_CONFIG.tracing.propagatorTypes,
            },
          ],
        },
      };

      // eslint-disable-next-line no-console
      console.log('[ARMS] 配置:', armsConfig);
      ArmsRum.init(armsConfig);
      // eslint-disable-next-line no-console
      console.log('[ARMS] 初始化成功');
    } catch (error) {
      console.error('[ARMS] 初始化失败:', error);
    }
  }

  /**
   * 设置用户信息
   */
  setUser(userId: string) {
    try {
      this.currentUserId = userId;

      // 如果已经初始化，重新初始化以更新用户信息
      if (this.isInitialized) {
        ArmsRum.init({
          pid: NEXT_PUBLIC_ARMS_PID!,
          endpoint: ARMS_CONFIG.endpoint,
          user: { name: userId },
        });
      }

      // eslint-disable-next-line no-console
      console.log('[ARMS] 用户信息已设置:', userId);
    } catch (error) {
      console.error('[ARMS] 设置用户信息失败:', error);
    }
  }
}

// 导出单例
export const armsManager = ArmsConfigManager.getInstance();

// 便捷方法
export const setUser = (userId: string) => armsManager.setUser(userId);
