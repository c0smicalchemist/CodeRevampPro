import { useState } from 'react';
import PurgeModal from '../PurgeModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function PurgeModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)} variant="destructive">Open Purge Modal</Button>
          <PurgeModal
            open={open}
            onClose={() => setOpen(false)}
            onConfirm={() => console.log('Purge confirmed')}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
