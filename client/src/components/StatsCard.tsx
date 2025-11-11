import { Card } from "@/components/ui/card";
import { Send, CheckCircle2, XCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface StatsCardProps {
  sent: number;
  delivered: number;
  failed: number;
}

export default function StatsCard({ sent, delivered, failed }: StatsCardProps) {
  const { t } = useLanguage();

  const stats = [
    { label: t("sent"), value: sent, icon: Send, color: "text-primary" },
    { label: t("delivered"), value: delivered, icon: CheckCircle2, color: "text-chart-2" },
    { label: t("failed"), value: failed, icon: XCircle, color: "text-destructive" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="p-6">
            <div className="flex items-center gap-4">
              <div className={`${stat.color} p-3 bg-muted rounded-lg`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold mt-1" data-testid={`text-${stat.label.toLowerCase()}`}>
                  {stat.value.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
