import MessageTable from '../MessageTable';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function MessageTableExample() {
  const mockMessages = [
    { id: "1", phone: "+1234567890", content: "Hello! This is a test message", status: "delivered", time: new Date().toISOString() },
    { id: "2", phone: "+0987654321", content: "Another message here with some longer content that will be truncated", status: "sent", time: new Date().toISOString() },
    { id: "3", phone: "+1122334455", content: "Failed delivery", status: "failed", time: new Date().toISOString() },
  ];

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <MessageTable
            messages={mockMessages}
            onReply={(phone) => console.log('Reply to:', phone)}
            onBlock={(phone) => console.log('Block:', phone)}
            onViewConversation={(phone) => console.log('View conversation:', phone)}
            onDownloadAll={() => console.log('Download all')}
            onPurge={() => console.log('Purge')}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
