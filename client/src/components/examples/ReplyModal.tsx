import { useState } from 'react';
import ReplyModal from '../ReplyModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function ReplyModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Reply Modal</Button>
          <ReplyModal
            open={open}
            onClose={() => setOpen(false)}
            phone="+1234567890"
            onSend={(msg) => console.log('Send:', msg)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
