import React, { useState } from 'react';
import {
  INITIAL_APPS,
  INITIAL_BANNERS,
  INITIAL_DEV_APPLICATIONS,
} from './data/mockCatalog';
import FloatingNavbar from './components/FloatingNavbar';
import RadialSidebar from './components/RadialSidebar';
import LandingPage from './components/LandingPage';
import AuthPages from './components/AuthPages';
import DashboardCatalog from './components/DashboardCatalog';
import AppDetailModal from './components/AppDetailModal';
import LeaderboardPage from './components/LeaderboardPage';
import SearchPage from './components/SearchPage';
import ProfilePage from './components/ProfilePage';
import DeveloperDashboard from './components/DeveloperDashboard';
import OwnerDashboard from './components/OwnerDashboard';

export default function App() {
  const [activePage, setActivePage] = useState('landing');
  const [mobileRadialOpen, setMobileRadialOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [apps, setApps] = useState(INITIAL_APPS);
  const [devRequests, setDevRequests] = useState(INITIAL_DEV_APPLICATIONS);
  const [selectedApp, setSelectedApp] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState(['app-kjcamera']);
  const [downloadedIds, setDownloadedIds] = useState([]);
  const [reports, setReports] = useState([]);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3400);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSubmit = ({ isRegister, name, email, forceOwner }) => {
    const isOwner = forceOwner || email.toLowerCase() === 'owner@apkdeck.id';
    setCurrentUser({
      id: isOwner ? 'owner-howkejaa' : `user-${Date.now()}`,
      name,
      email,
      role: isOwner ? 'owner' : 'user',
      developerStatus: isOwner ? 'approved' : 'none',
      studioName: isOwner ? 'HowKeJaa Studio' : '',
      bio: isOwner ? 'Pendiri & kurator utama APKDECK.' : '',
      githubUsername: isOwner ? 'howkejaa' : '',
      handle: isOwner ? '@howkejaa' : `@${name.toLowerCase().replace(/\s+/g, '')}`,
      rejectionReason: '',
    });
    showToast(isRegister ? `Selamat datang di APKDECK, ${name}` : `Berhasil masuk sebagai ${name}`);
    handleNavigate(isOwner ? 'owner' : 'dashboard');
  };

  const handleSubmitDevActivation = ({ studioName, bio, githubUsername }) => {
    if (!currentUser) return;
    setCurrentUser((prev) => ({
      ...prev,
      studioName,
      bio,
      githubUsername,
      developerStatus: 'pending',
      rejectionReason: '',
    }));
    setDevRequests((prev) => [
      {
        id: `dev-req-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        email: currentUser.email,
        studioName,
        bio,
        githubUsername,
        status: 'pending',
        rejectionReason: '',
        submittedAt: 'Hari ini',
      },
      ...prev,
    ]);
    showToast('Pengajuan aktivasi developer dikirim ke Owner.');
  };

  const handleReviewDevRequest = (reqId, status, reason) => {
    setDevRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status, rejectionReason: reason } : r))
    );
    const targetReq = devRequests.find((r) => r.id === reqId);
    if (targetReq && currentUser && currentUser.id === targetReq.userId) {
      setCurrentUser((prev) => ({
        ...prev,
        developerStatus: status,
        rejectionReason: reason,
      }));
    }
    showToast(
      status === 'approved'
        ? 'Akun developer disetujui dengan status centang hijau tua.'
        : 'Pengajuan developer ditolak dengan catatan.'
    );
  };

  const handleSubmitNewApp = (newAppData) => {
    const newEntry = {
      ...newAppData,
      id: `app-${Date.now()}`,
      downloads: 0,
      rating: 5.0,
      iconBg: '#122E34',
      iconLabel: newAppData.name.slice(0, 2).toUpperCase(),
      status: 'pending',
      rejectionReason: '',
      downloadUrl: '#pending',
    };
    setApps((prev) => [newEntry, ...prev]);
  };

  const handleReviewApp = (appId, status, reason) => {
    setApps((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status, rejectionReason: reason } : a))
    );
    showToast(
      status === 'approved'
        ? 'Aplikasi disetujui dan otomatis tayang publik.'
        : 'Aplikasi ditolak dengan catatan untuk developer.'
    );
  };

  const handleModerateApp = (appId, action) => {
    if (action === 'delete') {
      setApps((prev) => prev.filter((a) => a.id !== appId));
      showToast('Aplikasi dihapus permanen dari katalog.');
    } else {
      setApps((prev) =>
        prev.map((a) =>
          a.id === appId
            ? { ...a, status: 'blocked', rejectionReason: 'Diblokir oleh Owner APKDECK.' }
            : a
        )
      );
      showToast('Aplikasi diblokir dari tampilan publik.');
    }
  };

  const handleToggleBookmark = (appId) => {
    setBookmarkedIds((prev) =>
      prev.includes(appId) ? prev.filter((id) => id !== appId) : [...prev, appId]
    );
  };

  const handleDownloadApp = (app) => {
    setApps((prev) =>
      prev.map((a) => (a.id === app.id ? { ...a, downloads: a.downloads + 1 } : a))
    );
    setSelectedApp((prev) =>
      prev && prev.id === app.id ? { ...prev, downloads: prev.downloads + 1 } : prev
    );
    setDownloadedIds((prev) => (prev.includes(app.id) ? prev : [app.id, ...prev]));
    showToast(`Mengunduh ${app.name} (${app.format} · ${app.sizeMb} MB)...`);
  };

  const handleReportApp = (app, reason) => {
    setReports((prev) => [
      { id: `rep-${Date.now()}`, appId: app.id, appName: app.name, reason },
      ...prev,
    ]);
  };

  const pendingOwnerCount =
    apps.filter((a) => a.status === 'pending').length +
    devRequests.filter((d) => d.status === 'pending').length;

  const showSidebar = activePage !== 'login' && activePage !== 'register';

  return (
    <div className="min-h-screen bg-[#0E1D21] text-[#ABAFB5]">
      <FloatingNavbar
        activePage={activePage}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onOpenMobileRadial={() => setMobileRadialOpen(true)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full border border-[#E0B4B2]/30 bg-[#122E34] px-5 py-3 text-xs font-medium text-white shadow-pill">
          {toast}
        </div>
      )}

      <div className="mx-auto flex max-w-7xl gap-6 px-3 pb-16 pt-6 sm:px-6">
        {showSidebar && (
          <RadialSidebar
            activePage={activePage}
            onNavigate={handleNavigate}
            currentUser={currentUser}
            mobileOpen={mobileRadialOpen}
            onCloseMobile={() => setMobileRadialOpen(false)}
            pendingBadgeCount={pendingOwnerCount}
          />
        )}

        <main className="min-w-0 flex-1">
          {activePage === 'landing' && (
            <LandingPage
              banners={banners}
              featuredApps={apps.filter((a) => a.status === 'approved')}
              onNavigate={handleNavigate}
              onOpenDetail={(app) => setSelectedApp(app)}
              currentUser={currentUser}
            />
          )}

          {(activePage === 'login' || activePage === 'register') && (
            <AuthPages
              mode={activePage}
              onSwitchMode={(m) => handleNavigate(m)}
              onSubmitAuth={handleAuthSubmit}
            />
          )}

          {activePage === 'dashboard' && (
            <DashboardCatalog
              banners={banners}
              apps={apps}
              onOpenDetail={(app) => setSelectedApp(app)}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          {activePage === 'leaderboard' && (
            <LeaderboardPage apps={apps} onOpenDetail={(app) => setSelectedApp(app)} />
          )}

          {activePage === 'search' && (
            <SearchPage
              apps={apps}
              onOpenDetail={(app) => setSelectedApp(app)}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          {activePage === 'profile' && (
            <ProfilePage
              currentUser={currentUser}
              onNavigate={handleNavigate}
              onSubmitDevActivation={handleSubmitDevActivation}
              bookmarkedApps={apps.filter((a) => bookmarkedIds.includes(a.id))}
              downloadedApps={apps.filter((a) => downloadedIds.includes(a.id))}
              onOpenDetail={(app) => setSelectedApp(app)}
              onLogout={() => {
                setCurrentUser(null);
                handleNavigate('landing');
              }}
            />
          )}

          {activePage === 'developer' && (
            <DeveloperDashboard
              currentUser={currentUser}
              apps={apps}
              onNavigate={handleNavigate}
              onSubmitNewApp={handleSubmitNewApp}
            />
          )}

          {activePage === 'owner' && (
            <OwnerDashboard
              currentUser={currentUser}
              banners={banners}
              onAddBanner={(b) => setBanners((prev) => [{ ...b, id: `bn-${Date.now()}` }, ...prev])}
              onDeleteBanner={(id) => setBanners((prev) => prev.filter((b) => b.id !== id))}
              devRequests={devRequests}
              onReviewDevRequest={handleReviewDevRequest}
              apps={apps}
              onReviewApp={handleReviewApp}
              onModerateApp={handleModerateApp}
              reports={reports}
            />
          )}
        </main>
      </div>

      <AppDetailModal
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
        onDownloadApp={handleDownloadApp}
        isBookmarked={selectedApp ? bookmarkedIds.includes(selectedApp.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onReportApp={handleReportApp}
      />
    </div>
  );
}
