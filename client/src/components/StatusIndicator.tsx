interface StatusIndicatorProps {
  isOnline: boolean;
  label: string;
}

export default function StatusIndicator({ isOnline, label }: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-chart-2' : 'bg-destructive'}`} />
      <span className="text-xs font-mono text-muted-foreground">{label}</span>
    </div>
  );
}
