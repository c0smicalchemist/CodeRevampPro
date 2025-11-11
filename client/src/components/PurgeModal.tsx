import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface PurgeModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function PurgeModal({ open, onClose, onConfirm }: PurgeModalProps) {
  const { t } = useLanguage();

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-purge">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-destructive/10 rounded-full">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <DialogTitle className="text-xl">{t("purgeInbox")}</DialogTitle>
          </div>
          <DialogDescription className="text-base pt-2">
            {t("purgeWarning")}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-purge">
            {t("cancel")}
          </Button>
          <Button variant="destructive" onClick={handleConfirm} data-testid="button-confirm-purge">
            {t("confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
