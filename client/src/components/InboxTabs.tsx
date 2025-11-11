import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";

interface InboxTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  showManageUsers: boolean;
}

export default function InboxTabs({ activeTab, onTabChange, showManageUsers }: InboxTabsProps) {
  const { t } = useLanguage();

  const tabs = [
    { id: "all", label: t("allMessages") },
    { id: "sent", label: t("sent") },
    { id: "replied", label: t("replied") },
    { id: "blocked", label: t("blocked") },
    { id: "upload", label: t("uploadCSV") },
    { id: "stats", label: t("statistics") },
  ];

  if (showManageUsers) {
    tabs.push({ id: "users", label: t("manageUsers") });
  }

  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-1 p-1">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            data-testid={`tab-${tab.id}`}
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
