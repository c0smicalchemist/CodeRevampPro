import { useState } from 'react';
import CreateUserModal from '../CreateUserModal';
import { Button } from '@/components/ui/button';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function CreateUserModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <Button onClick={() => setOpen(true)}>Open Create User Modal</Button>
          <CreateUserModal
            open={open}
            onClose={() => setOpen(false)}
            onCreate={(u, p, r, b) => console.log('Create user:', u, r, b)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
