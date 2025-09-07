import { Skeleton } from "../../components/ui/skeleton"

export function ChatLoading() {
  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-5" />

      {/* Header Skeleton */}
      <div className="glass-strong border-b border-border/50 p-4 flex items-center justify-between relative z-20">
        <div className="flex items-center space-x-3">
          <Skeleton className="w-8 h-8 rounded-lg" />
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="flex items-center space-x-2">
          <Skeleton className="w-10 h-10 rounded-md" />
          <Skeleton className="w-10 h-10 rounded-md" />
          <Skeleton className="w-10 h-10 rounded-md" />
          <Skeleton className="w-10 h-10 rounded-full" />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Sidebar Skeleton */}
        <div className="w-80 glass-strong border-r border-border/50 flex flex-col">
          <div className="p-4 border-b border-border/50">
            <Skeleton className="h-6 w-16 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>

          <div className="p-2 space-y-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-3 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window Skeleton */}
        <div className="flex-1 flex flex-col">
          <div className="glass-strong border-b border-border/50 p-4 flex items-center space-x-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div>
              <Skeleton className="h-4 w-24 mb-1" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>

          <div className="flex-1 p-4 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={`flex items-end space-x-2 ${i % 2 === 0 ? "flex-row-reverse space-x-reverse" : ""}`}
              >
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className={`h-12 rounded-2xl ${i % 2 === 0 ? "w-48" : "w-36"}`} />
              </div>
            ))}
          </div>

          <div className="glass-strong border-t border-border/50 p-4">
            <div className="flex items-center space-x-2">
              <Skeleton className="w-10 h-10 rounded-md" />
              <Skeleton className="flex-1 h-10 rounded-md" />
              <Skeleton className="w-10 h-10 rounded-md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
