import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";

interface BalanceAdjustModalProps {
  open: boolean;
  onClose: () => void;
  onAdjust: (amount: number, type: "add" | "subtract") => void;
}

export default function BalanceAdjustModal({ open, onClose, onAdjust }: BalanceAdjustModalProps) {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"add" | "subtract">("add");
  const { t } = useLanguage();

  const handleAdjust = () => {
    const num = parseFloat(amount);
    if (!isNaN(num) && num > 0) {
      onAdjust(num, type);
      setAmount("");
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-adjust-balance">
        <DialogHeader>
          <DialogTitle>{t("adjustBalance")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="amount">{t("amount")}</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              data-testid="input-amount"
            />
          </div>

          <div className="space-y-2">
            <Label>{t("actions")}</Label>
            <Select value={type} onValueChange={(v) => setType(v as "add" | "subtract")}>
              <SelectTrigger data-testid="select-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="add">{t("add")}</SelectItem>
                <SelectItem value="subtract">{t("subtract")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-adjust">
            {t("cancel")}
          </Button>
          <Button onClick={handleAdjust} disabled={!amount} data-testid="button-save-adjust">
            {t("save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
