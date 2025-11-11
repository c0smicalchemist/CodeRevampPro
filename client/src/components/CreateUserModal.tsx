import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";

interface CreateUserModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (username: string, password: string, role: string, balance: number) => void;
}

export default function CreateUserModal({ open, onClose, onCreate }: CreateUserModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("用户");
  const [balance, setBalance] = useState("0");
  const { t } = useLanguage();

  const handleCreate = () => {
    if (username && password) {
      onCreate(username, password, role, parseFloat(balance) || 0);
      setUsername("");
      setPassword("");
      setRole("用户");
      setBalance("0");
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid="modal-create-user">
        <DialogHeader>
          <DialogTitle>{t("createNewUser")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="new-username">{t("username")}</Label>
            <Input
              id="new-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t("username")}
              data-testid="input-new-username"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-password">{t("password")}</Label>
            <Input
              id="new-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("password")}
              data-testid="input-new-password"
            />
          </div>

          <div className="space-y-2">
            <Label>{t("role")}</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger data-testid="select-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="用户">{t("user")}</SelectItem>
                <SelectItem value="管理员">{t("admin")}</SelectItem>
                <SelectItem value="超级管理员">{t("superAdmin")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="initial-balance">{t("initialBalance")}</Label>
            <Input
              id="initial-balance"
              type="number"
              step="0.01"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              placeholder="0.00"
              data-testid="input-initial-balance"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-create">
            {t("cancel")}
          </Button>
          <Button onClick={handleCreate} disabled={!username || !password} data-testid="button-confirm-create">
            {t("create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
