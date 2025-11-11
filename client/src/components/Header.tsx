import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusIndicator from "./StatusIndicator";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";

interface HeaderProps {
  apiStatus: boolean;
  smppStatus: boolean;
  showDemoDataBadge?: boolean;
  onLogout: () => void;
}

export default function Header({ apiStatus, smppStatus, showDemoDataBadge = false, onLogout }: HeaderProps) {
  const { t, language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          {showDemoDataBadge && (
            <Badge variant="secondary" className="text-xs" data-testid="badge-demo-data">
              {t("demoData")}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="hidden sm:flex items-center gap-4">
            <StatusIndicator isOnline={apiStatus} label={apiStatus ? t("apiOnline") : t("apiOffline")} />
            <StatusIndicator isOnline={smppStatus} label={smppStatus ? t("smppOnline") : t("smppOffline")} />
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>

          <Button
            variant={language === "en" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("en")}
            data-testid="button-lang-en"
          >
            🇬🇧 EN
          </Button>

          <Button
            variant={language === "zh" ? "default" : "ghost"}
            size="sm"
            onClick={() => setLanguage("zh")}
            data-testid="button-lang-zh"
          >
            🇨🇳 中文
          </Button>

          <Button variant="outline" size="sm" onClick={onLogout} data-testid="button-logout">
            {t("logout")}
          </Button>
        </div>
      </div>
    </header>
  );
}
