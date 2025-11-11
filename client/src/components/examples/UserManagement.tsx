import UserManagement from '../UserManagement';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function UserManagementExample() {
  const mockUsers = [
    { id: "1", username: "admin", role: "超级管理员", balance: 500, createdAt: new Date().toISOString() },
    { id: "2", username: "manager", role: "管理员", balance: 250, createdAt: new Date().toISOString() },
    { id: "3", username: "user1", role: "用户", balance: 100, createdAt: new Date().toISOString() },
  ];

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="p-8">
          <UserManagement
            users={mockUsers}
            currentUserRole="超级管理员"
            onCreateUser={() => console.log('Create user')}
            onDeleteUser={(id) => console.log('Delete user:', id)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
