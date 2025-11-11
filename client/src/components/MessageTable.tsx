import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export interface Message {
  id: string;
  phone: string;
  content: string;
  status: string;
  time: string;
}

interface MessageTableProps {
  messages: Message[];
  showActions?: boolean;
  onReply?: (phone: string) => void;
  onBlock?: (phone: string) => void;
  onViewConversation?: (phone: string) => void;
  onDownloadAll?: () => void;
  onPurge?: () => void;
}

export default function MessageTable({
  messages,
  showActions = true,
  onReply,
  onBlock,
  onViewConversation,
  onDownloadAll,
  onPurge,
}: MessageTableProps) {
  const { t } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-chart-2 text-white";
      case "failed":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-4">
      {(onDownloadAll || onPurge) && (
        <div className="flex gap-2 flex-wrap">
          {onDownloadAll && (
            <Button
              variant="outline"
              size="sm"
              onClick={onDownloadAll}
              data-testid="button-download-all"
            >
              <Download className="w-4 h-4 mr-2" />
              {t("downloadAllMessages")}
            </Button>
          )}
          {onPurge && (
            <Button
              variant="destructive"
              size="sm"
              onClick={onPurge}
              data-testid="button-purge"
            >
              {t("purgeInbox")}
            </Button>
          )}
        </div>
      )}

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">{t("phone")}</TableHead>
              <TableHead className="font-semibold">{t("content")}</TableHead>
              <TableHead className="font-semibold">{t("status")}</TableHead>
              <TableHead className="font-semibold">{t("time")}</TableHead>
              {showActions && <TableHead className="font-semibold">{t("actions")}</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={showActions ? 5 : 4} className="text-center text-muted-foreground py-8">
                  {t("noMessages")}
                </TableCell>
              </TableRow>
            ) : (
              messages.map((message) => (
                <TableRow key={message.id} className="hover-elevate">
                  <TableCell className="font-mono text-sm" data-testid={`text-phone-${message.id}`}>
                    {message.phone}
                  </TableCell>
                  <TableCell 
                    className="max-w-md truncate cursor-pointer"
                    onClick={() => onViewConversation?.(message.phone)}
                    data-testid={`text-content-${message.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      {message.content.substring(0, 50)}
                      {message.content.length > 50 && "..."}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(message.status)} text-xs`} data-testid={`badge-status-${message.id}`}>
                      {message.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground font-mono">
                    {new Date(message.time).toLocaleString()}
                  </TableCell>
                  {showActions && (
                    <TableCell>
                      <div className="flex gap-2">
                        {onReply && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onReply(message.phone)}
                            data-testid={`button-reply-${message.id}`}
                          >
                            {t("reply")}
                          </Button>
                        )}
                        {onBlock && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onBlock(message.phone)}
                            data-testid={`button-block-${message.id}`}
                          >
                            {t("block")}
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
