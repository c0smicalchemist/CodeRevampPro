import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";

interface ReplyModalProps {
  open: boolean;
  onClose: () => void;
  phone: string;
  onSend: (message: string) => void;
}

export default function ReplyModal({ open, onClose, phone, onSend }: ReplyModalProps) {
  const [message, setMessage] = useState("");
  const { t } = useLanguage();

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage("");
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-reply">
        <DialogHeader>
          <DialogTitle>{t("replyToSMS")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>{t("phone")}</Label>
            <Input value={phone} readOnly className="font-mono" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reply-message">{t("content")}</Label>
            <Textarea
              id="reply-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t("enterMessage")}
              rows={5}
              data-testid="textarea-reply"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-reply">
            {t("cancel")}
          </Button>
          <Button onClick={handleSend} disabled={!message.trim()} data-testid="button-send-reply">
            {t("send")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
