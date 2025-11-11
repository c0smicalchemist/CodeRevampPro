import LoginPage from '../LoginPage';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function LoginPageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LoginPage onLogin={(u, p) => console.log('Login:', u, p)} />
      </LanguageProvider>
    </ThemeProvider>
  );
}
