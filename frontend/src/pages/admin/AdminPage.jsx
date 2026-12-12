import { useAuthStore } from "@/stores/useAuthStore";
import { Header } from "@/pages/admin/components/Header";
import { DashboardStats } from "@/pages/admin/components/DashboardStats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { SongsTabContent } from "@/pages/admin/components/SongsTabContent";
import { AlbumsTabContent } from "@/pages/admin/components/AlbumsTabContent";

export function AdminPage() {
  const { isAdmin, isLoading } = useAuthStore();

  if (isLoading) {
    return <div className="p-6 text-text-subdued">Checking access...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Access Denied</h1>
          <p className="mt-2 text-text-subdued">
            You are not authorized to view the admin dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Header />
      <DashboardStats />

      <Tabs defaultValue="songs">
        <TabsList className="mb-4">
          <TabsTrigger value="songs">Songs</TabsTrigger>
          <TabsTrigger value="albums">Albums</TabsTrigger>
        </TabsList>

        <TabsContent value="songs">
          <SongsTabContent />
        </TabsContent>
        <TabsContent value="albums">
          <AlbumsTabContent />
        </TabsContent>
      </Tabs>
    </div>
  );
}
