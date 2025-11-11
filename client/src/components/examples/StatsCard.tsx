import StatsCard from '../StatsCard';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function StatsCardExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <StatsCard sent={1234} delivered={1150} failed={84} />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
