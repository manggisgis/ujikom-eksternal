export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-stone-50 flex flex-col justify-center items-center z-50">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-rose-100 border-t-rose-600 mb-4"></div>
      <h2 className="text-xl font-bold text-stone-700 animate-pulse">
        Loading Application...
      </h2>
    </div>
  );
}
