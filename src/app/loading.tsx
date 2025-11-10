import LoadingSpinner from "@/components/ui/loading-spinner";

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-card p-8 rounded-2xl shadow-2xl flex flex-col items-center">
          <LoadingSpinner />
          <p className="text-foreground font-bold text-lg mt-4">براہ کرم انتظار کریں...</p>
          <p className="text-muted-foreground mt-2">صفحہ لوڈ ہو رہا ہے۔</p>
        </div>
      </div>
  )
}
