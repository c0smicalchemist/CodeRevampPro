import StatusIndicator from '../StatusIndicator';

export default function StatusIndicatorExample() {
  return (
    <div className="flex flex-col gap-4 p-8">
      <StatusIndicator isOnline={true} label="API: Online" />
      <StatusIndicator isOnline={false} label="SMPP: Offline" />
    </div>
  );
}
