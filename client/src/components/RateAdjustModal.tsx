import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";

interface RateAdjustModalProps {
  open: boolean;
  onClose: () => void;
  onSetRate: (rate: number) => void;
}

export default function RateAdjustModal({ open, onClose, onSetRate }: RateAdjustModalProps) {
  const [rate, setRate] = useState("");
  const { t } = useLanguage();

  const handleSetRate = () => {
    const num = parseFloat(rate);
    if (!isNaN(num) && num >= 0) {
      onSetRate(num);
      setRate("");
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-set-rate">
        <DialogHeader>
          <DialogTitle>{t("setRate")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="rate">{t("ratePerSMS")}</Label>
            <Input
              id="rate"
              type="number"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="0.00"
              data-testid="input-rate"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-rate">
            {t("cancel")}
          </Button>
          <Button onClick={handleSetRate} disabled={!rate} data-testid="button-save-rate">
            {t("save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
