export default async function UserProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f14] via-[#12121c] to-[#0a0a10] px-4">
      
      <div className="relative w-full max-w-lg rounded-3xl p-[1px] bg-gradient-to-r from-orange-500/40 via-pink-500/40 to-purple-500/40">
        
        <div className="bg-[#161622] border border-gray-700 rounded-3xl p-10 shadow-2xl text-center">

          <h1 className="text-3xl font-bold text-white mb-2">
            User Profile
          </h1>

          <p className="text-gray-400 mb-8">
            This is the public profile page
          </p>

          <div className="flex flex-col items-center gap-4">

            <span className="text-xs uppercase tracking-wide text-gray-400">
              User ID
            </span>

            <span className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 text-black font-mono font-semibold text-lg shadow-lg">
              {id}
            </span>

          </div>

        </div>
      </div>
    </div>
  );
}
