export default function AdminLoading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-gray-800 border-t-transparent" />
        <span>読み込み中...</span>
      </div>
    </div>
  );
}
