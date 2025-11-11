import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface BalanceCardProps {
  balance: number;
  canAdjustBalance: boolean;
  canSetRate: boolean;
  onAdjustBalance: () => void;
  onSetRate: () => void;
}

export default function BalanceCard({
  balance,
  canAdjustBalance,
  canSetRate,
  onAdjustBalance,
  onSetRate,
}: BalanceCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="bg-gradient-to-br from-primary/90 to-primary text-primary-foreground p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold mb-1">{t("balance")}</h2>
          <p className="text-4xl font-bold" data-testid="text-balance">
            ${balance.toFixed(2)}
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {canAdjustBalance && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onAdjustBalance}
              data-testid="button-adjust-balance"
            >
              {t("adjustBalance")}
            </Button>
          )}
          {canSetRate && (
            <Button
              variant="secondary"
              size="sm"
              onClick={onSetRate}
              data-testid="button-set-rate"
            >
              {t("setRate")}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
