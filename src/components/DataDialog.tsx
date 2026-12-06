import { Download, RotateCcw, Upload } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useAppStore } from '@/store/useAppStore';

export function DataDialog({ trigger }: { trigger: React.ReactNode }) {
  const exportJSON = useAppStore((state) => state.exportJSON);
  const importJSON = useAppStore((state) => state.importJSON);
  const resetAll = useAppStore((state) => state.resetAll);
  const schemes = useAppStore((state) => state.schemes);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [message, setMessage] = React.useState<{ tone: 'success' | 'error'; text: string } | null>(
    null,
  );

  const handleExport = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `固伤计算器-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage({ tone: 'success', text: '已导出 JSON 文件' });
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const raw = await file.text();
      const result = importJSON(raw);
      setMessage(
        result.ok
          ? { tone: 'success', text: '导入成功，角色与五开配置已更新' }
          : { tone: 'error', text: result.error },
      );
    } catch {
      setMessage({ tone: 'error', text: '读取文件失败' });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>数据与备份</DialogTitle>
          <DialogDescription>
            配置只保存在当前浏览器。导出 JSON 可以备份或发给朋友；导入会覆盖当前角色、五开配置和怪物抗性配置。
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <Button type="button" variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4" />
              导出 JSON
            </Button>
            <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>
              <Upload className="h-4 w-4" />
              导入 JSON
            </Button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
          <p className="text-xs text-muted-foreground">当前已保存 {schemes.length} 套命名方案。</p>
          {message ? (
            <p
              className={
                message.tone === 'success'
                  ? 'text-sm text-success'
                  : 'text-sm text-destructive'
              }
            >
              {message.text}
            </p>
          ) : null}
        </div>

        <DialogFooter className="justify-between sm:justify-between">
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => {
              if (window.confirm('确定清空本地保存的所有配置和方案吗？此操作不可撤销。')) {
                resetAll();
                setMessage({ tone: 'success', text: '已恢复默认配置' });
              }
            }}
          >
            <RotateCcw className="h-4 w-4" />
            清空本地数据
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
