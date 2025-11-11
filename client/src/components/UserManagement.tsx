import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Trash2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export interface User {
  id: string;
  username: string;
  role: string;
  balance: number;
  createdAt: string;
}

interface UserManagementProps {
  users: User[];
  currentUserRole: string;
  onCreateUser: () => void;
  onDeleteUser: (id: string) => void;
}

export default function UserManagement({ users, currentUserRole, onCreateUser, onDeleteUser }: UserManagementProps) {
  const { t } = useLanguage();

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "超级管理员":
      case "Super Admin":
        return "bg-destructive text-destructive-foreground";
      case "管理员":
      case "Admin":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const canDeleteUser = (userRole: string) => {
    if (currentUserRole === "超级管理员") return true;
    if (currentUserRole === "管理员" && userRole !== "超级管理员") return true;
    return false;
  };

  return (
    <div className="space-y-4">
      <Button onClick={onCreateUser} data-testid="button-create-user">
        <UserPlus className="w-4 h-4 mr-2" />
        {t("createNewUser")}
      </Button>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">{t("username")}</TableHead>
              <TableHead className="font-semibold">{t("role")}</TableHead>
              <TableHead className="font-semibold">{t("balance")}</TableHead>
              <TableHead className="font-semibold">{t("created")}</TableHead>
              <TableHead className="font-semibold">{t("actions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="hover-elevate">
                <TableCell className="font-medium">{user.username}</TableCell>
                <TableCell>
                  <Badge className={getRoleBadgeColor(user.role)}>
                    {user.role === "超级管理员" ? t("superAdmin") : 
                     user.role === "管理员" ? t("admin") : t("user")}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono">${user.balance.toFixed(2)}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(user.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {canDeleteUser(user.role) && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => onDeleteUser(user.id)}
                      data-testid={`button-delete-user-${user.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
