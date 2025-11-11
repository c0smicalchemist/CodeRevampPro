import BlockedTable from '../BlockedTable';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function BlockedTableExample() {
  const mockBlocked = [
    { id: "1", phone: "+1234567890", reason: "Spam", time: new Date().toISOString() },
    { id: "2", phone: "+0987654321", reason: "Manual block", time: new Date().toISOString() },
  ];

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <BlockedTable
            blockedNumbers={mockBlocked}
            onUnblock={(phone) => console.log('Unblock:', phone)}
            onDelete={(id) => console.log('Delete:', id)}
            onDownload={() => console.log('Download CSV')}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
