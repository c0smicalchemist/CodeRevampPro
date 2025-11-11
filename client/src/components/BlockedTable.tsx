import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, Trash2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export interface BlockedNumber {
  id: string;
  phone: string;
  reason: string;
  time: string;
}

interface BlockedTableProps {
  blockedNumbers: BlockedNumber[];
  onUnblock: (phone: string) => void;
  onDelete: (id: string) => void;
  onDownload: () => void;
}

export default function BlockedTable({ blockedNumbers, onUnblock, onDelete, onDownload }: BlockedTableProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <Button
        variant="outline"
        size="sm"
        onClick={onDownload}
        data-testid="button-download-blocked"
      >
        <Download className="w-4 h-4 mr-2" />
        {t("downloadBlocked")}
      </Button>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">{t("phone")}</TableHead>
              <TableHead className="font-semibold">{t("reason")}</TableHead>
              <TableHead className="font-semibold">{t("time")}</TableHead>
              <TableHead className="font-semibold">{t("actions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {blockedNumbers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                  {t("noMessages")}
                </TableCell>
              </TableRow>
            ) : (
              blockedNumbers.map((blocked) => (
                <TableRow key={blocked.id} className="hover-elevate">
                  <TableCell className="font-mono text-sm">{blocked.phone}</TableCell>
                  <TableCell>{blocked.reason}</TableCell>
                  <TableCell className="text-sm text-muted-foreground font-mono">
                    {new Date(blocked.time).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUnblock(blocked.phone)}
                        data-testid={`button-unblock-${blocked.id}`}
                      >
                        {t("unblock")}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(blocked.id)}
                        data-testid={`button-delete-${blocked.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
