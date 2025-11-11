import BalanceCard from '../BalanceCard';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function BalanceCardExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <BalanceCard
            balance={250.50}
            canAdjustBalance={true}
            canSetRate={true}
            onAdjustBalance={() => console.log('Adjust balance')}
            onSetRate={() => console.log('Set rate')}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
