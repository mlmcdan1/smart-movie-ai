export default function ProfilePage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-5xl flex-col items-center justify-center px-6 py-16 text-center text-white/80 md:px-12 lg:px-16">
      <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] px-8 py-12 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.9)]">
        <h1 className="text-3xl font-semibold text-white">Profile</h1>
        <p className="text-sm text-white/70">Profile details will appear here once you connect user data.</p>
      </div>
    </main>
  );
}
