import { useState } from 'react';
import BlockModal from '../BlockModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function BlockModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Block Modal</Button>
          <BlockModal
            open={open}
            onClose={() => setOpen(false)}
            phone="+1234567890"
            onBlock={(reason) => console.log('Block with reason:', reason)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
