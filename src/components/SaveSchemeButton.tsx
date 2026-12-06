import { Save } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/store/useAppStore';

export function SaveSchemeButton({ defaultName = '我的固伤方案' }: { defaultName?: string }) {
  const saveScheme = useAppStore((state) => state.saveScheme);
  const character = useAppStore((state) => state.character);
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState(defaultName);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setName(character.name ? `${character.name} 方案` : defaultName);
      }}
    >
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <Save className="h-4 w-4" />
          保存方案
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>保存当前方案</DialogTitle>
          <DialogDescription>
            会把当前角色和五开配置一起存到浏览器本地，可在首页快速载入。
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="scheme-name">方案名称</Label>
          <Input
            id="scheme-name"
            value={name}
            maxLength={40}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && name.trim()) {
                saveScheme(name);
                setOpen(false);
              }
            }}
          />
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button
            type="button"
            disabled={!name.trim()}
            onClick={() => {
              saveScheme(name);
              setOpen(false);
            }}
          >
            保存
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
