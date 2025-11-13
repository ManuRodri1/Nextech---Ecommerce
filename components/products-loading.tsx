import { Card, CardContent, CardFooter } from "@/components/ui/card"

export function ProductsLoading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <Card key={i} className="overflow-hidden group tech-card animate-pulse">
          <div className="relative aspect-square bg-muted"></div>
          <CardContent className="p-4 space-y-2">
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-3 bg-muted rounded w-1/2"></div>
            <div className="h-4 bg-muted rounded w-1/4"></div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <div className="h-8 bg-muted rounded w-full"></div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
