import { useState } from 'react';
import ConversationModal from '../ConversationModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function ConversationModalExample() {
  const [open, setOpen] = useState(false);

  const mockMessages = [
    { id: "1", content: "Hello! How can I help you?", status: "delivered", time: new Date(Date.now() - 3600000).toISOString(), isSent: true },
    { id: "2", content: "Hi, I have a question about my order", status: "delivered", time: new Date(Date.now() - 3000000).toISOString(), isSent: false },
    { id: "3", content: "Of course, what's your order number?", status: "delivered", time: new Date(Date.now() - 2400000).toISOString(), isSent: true },
    { id: "4", content: "It's #12345", status: "sent", time: new Date().toISOString(), isSent: false },
  ];

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Conversation</Button>
          <ConversationModal
            open={open}
            onClose={() => setOpen(false)}
            phone="+1234567890"
            messages={mockMessages}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
