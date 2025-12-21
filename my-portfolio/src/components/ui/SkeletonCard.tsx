// src/components/ui/SkeletonCard.tsx
export default function SkeletonCard() {
  return (
    <div className="bg-gray-900/50 border border-white/5 rounded-2xl p-6 flex flex-col h-full animate-pulse">
      {/* Başlık için gri çizgi */}
      <div className="h-7 bg-gray-700 rounded-md w-3/4 mb-4"></div>

      {/* Açıklama için 3 satır gri çizgi */}
      <div className="space-y-2 mb-6 flex-grow">
        <div className="h-4 bg-gray-700/50 rounded w-full"></div>
        <div className="h-4 bg-gray-700/50 rounded w-full"></div>
        <div className="h-4 bg-gray-700/50 rounded w-2/3"></div>
      </div>

      {/* Etiketler için yuvarlaklar */}
      <div className="flex gap-2 mb-6">
        <div className="h-6 w-12 bg-gray-800 rounded-full"></div>
        <div className="h-6 w-16 bg-gray-800 rounded-full"></div>
        <div className="h-6 w-10 bg-gray-800 rounded-full"></div>
      </div>

      {/* Buton yeri */}
      <div className="h-10 bg-gray-800 rounded-xl w-full mt-auto"></div>
    </div>
  );
}
