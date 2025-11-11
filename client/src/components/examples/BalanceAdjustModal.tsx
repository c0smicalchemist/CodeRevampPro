import { useState } from 'react';
import BalanceAdjustModal from '../BalanceAdjustModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function BalanceAdjustModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Balance Adjust Modal</Button>
          <BalanceAdjustModal
            open={open}
            onClose={() => setOpen(false)}
            onAdjust={(amount, type) => console.log('Adjust:', type, amount)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
