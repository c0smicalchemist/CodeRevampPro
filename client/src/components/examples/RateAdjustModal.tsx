import { useState } from 'react';
import RateAdjustModal from '../RateAdjustModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function RateAdjustModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Rate Adjust Modal</Button>
          <RateAdjustModal
            open={open}
            onClose={() => setOpen(false)}
            onSetRate={(rate) => console.log('Set rate:', rate)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
