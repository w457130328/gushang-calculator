export function teamSlotName(name: string | undefined, index: number): string {
  return name ?? (index === 0 ? '队长' : `队员${index}`);
}
