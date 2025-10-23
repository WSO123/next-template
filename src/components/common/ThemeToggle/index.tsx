'use client';

import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

export function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // 避免服务端渲染不一致
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-10 w-10" />; // 占位符
  }

  const currentTheme = theme === 'system' ? systemTheme : theme;

  return (
    <div className="flex items-center gap-1 rounded-lg border bg-card p-1">
      <button
        onClick={() => setTheme('light')}
        className={cn(
          'rounded p-2 transition-colors',
          currentTheme === 'light'
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted'
        )}
        aria-label="浅色模式"
      >
        <Sun size={16} />
      </button>

      <button
        onClick={() => setTheme('dark')}
        className={cn(
          'rounded p-2 transition-colors',
          currentTheme === 'dark'
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted'
        )}
        aria-label="暗黑模式"
      >
        <Moon size={16} />
      </button>

      <button
        onClick={() => setTheme('system')}
        className={cn(
          'rounded p-2 transition-colors',
          theme === 'system'
            ? 'bg-primary text-primary-foreground'
            : 'hover:bg-muted'
        )}
        aria-label="跟随系统"
      >
        <Monitor size={16} />
      </button>
    </div>
  );
}
