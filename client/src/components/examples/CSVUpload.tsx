import CSVUpload from '../CSVUpload';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function CSVUploadExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8 max-w-2xl">
          <CSVUpload
            onUpload={(file, message) => console.log('Upload:', file.name, message)}
            onDownloadTemplate={() => console.log('Download template')}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
