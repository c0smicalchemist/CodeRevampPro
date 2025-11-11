import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface CSVUploadProps {
  onUpload: (file: File, message: string) => void;
  onDownloadTemplate: () => void;
}

export default function CSVUpload({ onUpload, onDownloadTemplate }: CSVUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const { t } = useLanguage();

  const handleSubmit = () => {
    if (file && message.trim()) {
      onUpload(file, message);
      setFile(null);
      setMessage("");
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-8 border-2 border-dashed border-border hover:border-primary/50 transition-colors">
        <div className="text-center space-y-4">
          <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
          <div>
            <p className="font-medium mb-2">{t("uploadCSVFile")}</p>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="text-sm"
              data-testid="input-csv-file"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onDownloadTemplate}
            data-testid="button-download-template"
          >
            <Download className="w-4 h-4 mr-2" />
            {t("downloadTemplate")}
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="space-y-4">
          <Label htmlFor="bulk-message">{t("smsMessage")}</Label>
          <Textarea
            id="bulk-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t("enterMessage")}
            rows={5}
            data-testid="textarea-bulk-message"
          />
          <Button
            onClick={handleSubmit}
            disabled={!file || !message.trim()}
            className="w-full"
            data-testid="button-upload-send"
          >
            <Upload className="w-4 h-4 mr-2" />
            {t("uploadAndSend")}
          </Button>
        </div>
      </Card>
    </div>
  );
}
