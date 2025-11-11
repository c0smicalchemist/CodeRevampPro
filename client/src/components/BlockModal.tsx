import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";

interface BlockModalProps {
  open: boolean;
  onClose: () => void;
  phone: string;
  onBlock: (reason: string) => void;
}

export default function BlockModal({ open, onClose, phone, onBlock }: BlockModalProps) {
  const [reason, setReason] = useState("");
  const { t } = useLanguage();

  const handleBlock = () => {
    onBlock(reason || "Manual block");
    setReason("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-block">
        <DialogHeader>
          <DialogTitle>{t("blockNumber")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>{t("phone")}</Label>
            <Input value={phone} readOnly className="font-mono" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="block-reason">{t("reason")}</Label>
            <Textarea
              id="block-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t("reason")}
              rows={3}
              data-testid="textarea-block-reason"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-block">
            {t("cancel")}
          </Button>
          <Button variant="destructive" onClick={handleBlock} data-testid="button-confirm-block">
            {t("block")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
