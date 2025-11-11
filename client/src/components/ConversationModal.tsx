import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/contexts/LanguageContext";

export interface ConversationMessage {
  id: string;
  content: string;
  status: string;
  time: string;
  isSent: boolean;
}

interface ConversationModalProps {
  open: boolean;
  onClose: () => void;
  phone: string;
  messages: ConversationMessage[];
}

export default function ConversationModal({ open, onClose, phone, messages }: ConversationModalProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]" data-testid="modal-conversation">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            {t("conversation")}
            <Badge variant="outline" className="font-mono text-sm">
              {phone}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isSent ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-md ${message.isSent ? 'text-right' : 'text-left'}`}>
                  <div
                    className={`inline-block rounded-2xl px-4 py-2 ${
                      message.isSent
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-1 px-2">
                    <span className="text-xs text-muted-foreground font-mono">
                      {new Date(message.time).toLocaleString()}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {message.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
