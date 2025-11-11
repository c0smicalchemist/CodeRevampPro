import { useState, useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import LoginPage from "@/components/LoginPage";
import Header from "@/components/Header";
import BalanceCard from "@/components/BalanceCard";
import InboxTabs from "@/components/InboxTabs";
import MessageTable, { Message } from "@/components/MessageTable";
import BlockedTable, { BlockedNumber } from "@/components/BlockedTable";
import StatsCard from "@/components/StatsCard";
import CSVUpload from "@/components/CSVUpload";
import UserManagement, { User } from "@/components/UserManagement";
import ConversationModal, { ConversationMessage } from "@/components/ConversationModal";
import ReplyModal from "@/components/ReplyModal";
import BlockModal from "@/components/BlockModal";
import PurgeModal from "@/components/PurgeModal";
import BalanceAdjustModal from "@/components/BalanceAdjustModal";
import RateAdjustModal from "@/components/RateAdjustModal";
import CreateUserModal from "@/components/CreateUserModal";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality - Mock data generator
const generateMockMessages = (): Message[] => [
  {
    id: "1",
    phone: "+1234567890",
    content: "Hello! Thank you for your service. Looking forward to working together.",
    status: "delivered",
    time: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "2",
    phone: "+0987654321",
    content: "Can you send me the details about the new promotion?",
    status: "sent",
    time: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "3",
    phone: "+1122334455",
    content: "Thank you for the update!",
    status: "delivered",
    time: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: "4",
    phone: "+5566778899",
    content: "Message delivery failed - invalid number",
    status: "failed",
    time: new Date(Date.now() - 14400000).toISOString(),
  },
];

//todo: remove mock functionality - Mock blocked numbers
const generateMockBlocked = (): BlockedNumber[] => [
  {
    id: "1",
    phone: "+9999999999",
    reason: "Spam",
    time: new Date(Date.now() - 86400000).toISOString(),
  },
];

//todo: remove mock functionality - Mock users
const generateMockUsers = (): User[] => [
  {
    id: "1",
    username: "admin",
    role: "超级管理员",
    balance: 500.00,
    createdAt: new Date(Date.now() - 2592000000).toISOString(),
  },
  {
    id: "2",
    username: "manager",
    role: "管理员",
    balance: 250.00,
    createdAt: new Date(Date.now() - 1296000000).toISOString(),
  },
  {
    id: "3",
    username: "user1",
    role: "用户",
    balance: 100.00,
    createdAt: new Date(Date.now() - 864000000).toISOString(),
  },
];

function App() {
  //todo: remove mock functionality - Replace with real auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState("all");
  
  //todo: remove mock functionality - Replace with API data
  const [messages, setMessages] = useState<Message[]>([]);
  const [blockedNumbers, setBlockedNumbers] = useState<BlockedNumber[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [apiStatus, setApiStatus] = useState(true);
  const [smppStatus, setSmppStatus] = useState(true);
  const [showDemoData, setShowDemoData] = useState(true);

  const [conversationPhone, setConversationPhone] = useState<string | null>(null);
  const [replyPhone, setReplyPhone] = useState<string | null>(null);
  const [blockPhone, setBlockPhone] = useState<string | null>(null);
  const [showPurgeModal, setShowPurgeModal] = useState(false);
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [showRateModal, setShowRateModal] = useState(false);
  const [showCreateUserModal, setShowCreateUserModal] = useState(false);

  const { toast } = useToast();

  //todo: remove mock functionality - Initialize with mock data
  useEffect(() => {
    if (isLoggedIn && showDemoData) {
      setMessages(generateMockMessages());
      setBlockedNumbers(generateMockBlocked());
      setUsers(generateMockUsers());
    }
  }, [isLoggedIn, showDemoData]);

  //todo: remove mock functionality - Replace with real API call
  const handleLogin = (username: string, password: string) => {
    console.log("Login attempt:", username);
    
    const mockUser: User = {
      id: "1",
      username: username,
      role: username === "admin" ? "超级管理员" : username === "manager" ? "管理员" : "用户",
      balance: 250.50,
      createdAt: new Date().toISOString(),
    };

    setCurrentUser(mockUser);
    setIsLoggedIn(true);
    toast({
      title: "Login Successful",
      description: `Welcome back, ${username}!`,
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab("all");
    setShowDemoData(true);
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
  };

  const handleViewConversation = (phone: string) => {
    setConversationPhone(phone);
  };

  //todo: remove mock functionality - Mock conversation messages
  const getConversationMessages = (phone: string): ConversationMessage[] => {
    return [
      {
        id: "1",
        content: "Hello! How can I help you today?",
        status: "delivered",
        time: new Date(Date.now() - 7200000).toISOString(),
        isSent: true,
      },
      {
        id: "2",
        content: "Hi, I need some information about your services",
        status: "delivered",
        time: new Date(Date.now() - 6000000).toISOString(),
        isSent: false,
      },
      {
        id: "3",
        content: "Of course! What would you like to know?",
        status: "delivered",
        time: new Date(Date.now() - 4800000).toISOString(),
        isSent: true,
      },
      {
        id: "4",
        content: messages.find(m => m.phone === phone)?.content || "Thank you!",
        status: messages.find(m => m.phone === phone)?.status || "sent",
        time: messages.find(m => m.phone === phone)?.time || new Date().toISOString(),
        isSent: false,
      },
    ];
  };

  const handleReply = (message: string) => {
    console.log("Send reply to", replyPhone, ":", message);
    
    if (replyPhone) {
      const newMessage: Message = {
        id: Date.now().toString(),
        phone: replyPhone,
        content: message,
        status: "sent",
        time: new Date().toISOString(),
      };
      setMessages([newMessage, ...messages]);
      
      //todo: remove mock functionality - Remove this demo data cleanup logic
      if (showDemoData && messages.length > 0) {
        setShowDemoData(false);
        setMessages([newMessage]);
      }
    }
    
    toast({
      title: "Reply Sent",
      description: `Message sent to ${replyPhone}`,
    });
  };

  const handleBlock = (reason: string) => {
    console.log("Block", blockPhone, "Reason:", reason);
    
    if (blockPhone) {
      const newBlocked: BlockedNumber = {
        id: Date.now().toString(),
        phone: blockPhone,
        reason,
        time: new Date().toISOString(),
      };
      setBlockedNumbers([newBlocked, ...blockedNumbers]);
      
      setMessages(messages.filter(m => m.phone !== blockPhone));
      
      //todo: remove mock functionality - Remove this demo data cleanup logic
      if (showDemoData) {
        setShowDemoData(false);
      }
    }
    
    toast({
      title: "Number Blocked",
      description: `${blockPhone} has been blocked`,
    });
  };

  const handleUnblock = (phone: string) => {
    console.log("Unblock", phone);
    setBlockedNumbers(blockedNumbers.filter(b => b.phone !== phone));
    toast({
      title: "Number Unblocked",
      description: `${phone} has been unblocked`,
    });
  };

  const handleDeleteBlocked = (id: string) => {
    console.log("Delete blocked number:", id);
    setBlockedNumbers(blockedNumbers.filter(b => b.id !== id));
    toast({
      title: "Deleted",
      description: "Blocked number removed from database",
    });
  };

  const handleDownloadBlocked = () => {
    console.log("Download blocked numbers CSV");
    const csv = "Phone Number,Reason,Blocked Date\n" + 
      blockedNumbers.map(b => `${b.phone},"${b.reason}",${new Date(b.time).toLocaleString()}`).join("\n");
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `blocked_numbers_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    toast({
      title: "CSV Downloaded",
      description: "Blocked numbers exported successfully",
    });
  };

  const handleDownloadAllMessages = () => {
    console.log("Download all messages CSV");
    const csv = "Phone,Content,Status,Time\n" + 
      messages.map(m => `${m.phone},"${m.content}",${m.status},${new Date(m.time).toLocaleString()}`).join("\n");
    
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `all_messages_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    toast({
      title: "CSV Downloaded",
      description: "All messages exported successfully",
    });
  };

  const handlePurge = () => {
    console.log("Purge inbox");
    if (activeTab === "all" || activeTab === "sent" || activeTab === "replied") {
      setMessages([]);
    } else if (activeTab === "blocked") {
      setBlockedNumbers([]);
    }
    
    //todo: remove mock functionality - Remove this demo data cleanup logic
    setShowDemoData(false);
    
    toast({
      title: "Inbox Purged",
      description: "All data has been removed",
      variant: "destructive",
    });
  };

  const handleBalanceAdjust = (amount: number, type: "add" | "subtract") => {
    console.log("Adjust balance:", type, amount);
    if (currentUser) {
      const newBalance = type === "add" 
        ? currentUser.balance + amount 
        : currentUser.balance - amount;
      setCurrentUser({ ...currentUser, balance: Math.max(0, newBalance) });
      
      toast({
        title: "Balance Adjusted",
        description: `${type === "add" ? "Added" : "Subtracted"} $${amount.toFixed(2)}`,
      });
    }
  };

  const handleSetRate = (rate: number) => {
    console.log("Set rate:", rate);
    toast({
      title: "Rate Updated",
      description: `SMS rate set to $${rate.toFixed(2)} per message`,
    });
  };

  const handleCreateUser = (username: string, password: string, role: string, balance: number) => {
    console.log("Create user:", username, role, balance);
    const newUser: User = {
      id: Date.now().toString(),
      username,
      role,
      balance,
      createdAt: new Date().toISOString(),
    };
    setUsers([...users, newUser]);
    
    toast({
      title: "User Created",
      description: `${username} has been created successfully`,
    });
  };

  const handleDeleteUser = (id: string) => {
    console.log("Delete user:", id);
    setUsers(users.filter(u => u.id !== id));
    toast({
      title: "User Deleted",
      description: "User has been removed from the system",
    });
  };

  const handleCSVUpload = (file: File, message: string) => {
    console.log("Upload CSV:", file.name, "Message:", message);
    
    //todo: remove mock functionality - Replace with real bulk SMS sending
    const newMessages: Message[] = [
      {
        id: Date.now().toString(),
        phone: "+1111111111",
        content: message,
        status: "sent",
        time: new Date().toISOString(),
      },
      {
        id: (Date.now() + 1).toString(),
        phone: "+2222222222",
        content: message,
        status: "delivered",
        time: new Date().toISOString(),
      },
    ];
    
    setMessages([...newMessages, ...messages]);
    
    //todo: remove mock functionality - Remove this demo data cleanup logic
    if (showDemoData) {
      setShowDemoData(false);
    }
    
    toast({
      title: "SMS Sent",
      description: `Bulk SMS sent to ${newMessages.length} numbers`,
    });
  };

  const handleDownloadTemplate = () => {
    const csv = "phone,name,email\n+1234567890,John Doe,john@example.com\n+0987654321,Jane Smith,jane@example.com";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "contact_template.csv";
    a.click();
    
    toast({
      title: "Template Downloaded",
      description: "CSV template ready to use",
    });
  };

  const sentMessages = messages.filter(m => m.status === "sent" || m.status === "delivered");
  const repliedMessages = messages;
  const stats = {
    sent: messages.length,
    delivered: messages.filter(m => m.status === "delivered").length,
    failed: messages.filter(m => m.status === "failed").length,
  };

  if (!isLoggedIn) {
    return (
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider>
              <LoginPage onLogin={handleLogin} />
              <Toaster />
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-background">
              <Header
                apiStatus={apiStatus}
                smppStatus={smppStatus}
                showDemoDataBadge={showDemoData}
                onLogout={handleLogout}
              />

              <main className="container mx-auto px-4 sm:px-6 py-6 space-y-6">
                <BalanceCard
                  balance={currentUser?.balance || 0}
                  canAdjustBalance={currentUser?.role === "超级管理员"}
                  canSetRate={currentUser?.role === "超级管理员"}
                  onAdjustBalance={() => setShowBalanceModal(true)}
                  onSetRate={() => setShowRateModal(true)}
                />

                <InboxTabs
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  showManageUsers={currentUser?.role === "超级管理员" || currentUser?.role === "管理员"}
                />

                <div className="mt-6">
                  {activeTab === "all" && (
                    <MessageTable
                      messages={messages}
                      onReply={(phone) => setReplyPhone(phone)}
                      onBlock={(phone) => setBlockPhone(phone)}
                      onViewConversation={handleViewConversation}
                      onDownloadAll={handleDownloadAllMessages}
                      onPurge={() => setShowPurgeModal(true)}
                    />
                  )}

                  {activeTab === "sent" && (
                    <MessageTable
                      messages={sentMessages}
                      onReply={(phone) => setReplyPhone(phone)}
                      onBlock={(phone) => setBlockPhone(phone)}
                      onViewConversation={handleViewConversation}
                      onDownloadAll={handleDownloadAllMessages}
                      onPurge={() => setShowPurgeModal(true)}
                    />
                  )}

                  {activeTab === "replied" && (
                    <MessageTable
                      messages={repliedMessages}
                      onReply={(phone) => setReplyPhone(phone)}
                      onBlock={(phone) => setBlockPhone(phone)}
                      onViewConversation={handleViewConversation}
                      onDownloadAll={handleDownloadAllMessages}
                      onPurge={() => setShowPurgeModal(true)}
                    />
                  )}

                  {activeTab === "blocked" && (
                    <BlockedTable
                      blockedNumbers={blockedNumbers}
                      onUnblock={handleUnblock}
                      onDelete={handleDeleteBlocked}
                      onDownload={handleDownloadBlocked}
                    />
                  )}

                  {activeTab === "upload" && (
                    <CSVUpload
                      onUpload={handleCSVUpload}
                      onDownloadTemplate={handleDownloadTemplate}
                    />
                  )}

                  {activeTab === "stats" && (
                    <StatsCard
                      sent={stats.sent}
                      delivered={stats.delivered}
                      failed={stats.failed}
                    />
                  )}

                  {activeTab === "users" && (
                    <UserManagement
                      users={users}
                      currentUserRole={currentUser?.role || "用户"}
                      onCreateUser={() => setShowCreateUserModal(true)}
                      onDeleteUser={handleDeleteUser}
                    />
                  )}
                </div>
              </main>

              {conversationPhone && (
                <ConversationModal
                  open={!!conversationPhone}
                  onClose={() => setConversationPhone(null)}
                  phone={conversationPhone}
                  messages={getConversationMessages(conversationPhone)}
                />
              )}

              {replyPhone && (
                <ReplyModal
                  open={!!replyPhone}
                  onClose={() => setReplyPhone(null)}
                  phone={replyPhone}
                  onSend={handleReply}
                />
              )}

              {blockPhone && (
                <BlockModal
                  open={!!blockPhone}
                  onClose={() => setBlockPhone(null)}
                  phone={blockPhone}
                  onBlock={handleBlock}
                />
              )}

              <PurgeModal
                open={showPurgeModal}
                onClose={() => setShowPurgeModal(false)}
                onConfirm={handlePurge}
              />

              <BalanceAdjustModal
                open={showBalanceModal}
                onClose={() => setShowBalanceModal(false)}
                onAdjust={handleBalanceAdjust}
              />

              <RateAdjustModal
                open={showRateModal}
                onClose={() => setShowRateModal(false)}
                onSetRate={handleSetRate}
              />

              <CreateUserModal
                open={showCreateUserModal}
                onClose={() => setShowCreateUserModal(false)}
                onCreate={handleCreateUser}
              />
            </div>

            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
