import { useState } from 'react';
import InboxTabs from '../InboxTabs';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function InboxTabsExample() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <InboxTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            showManageUsers={true}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
