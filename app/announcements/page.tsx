import Announcements from "@/components/Announcement";

export const metadata = {
  title: "Repo-lyzer | Announcements",
  description:
    "Stay updated with the latest releases and announcements for Repo-lyzer.",
};

export default function AnnouncementsPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 to-black text-white py-16">
      <h1 className="text-5xl font-bold text-center mb-12">Announcements</h1>
      <Announcements />
    </main>
  );
}
