import Header from '../Header';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header
          apiStatus={true}
          smppStatus={true}
          showDemoDataBadge={true}
          onLogout={() => console.log('Logout')}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
