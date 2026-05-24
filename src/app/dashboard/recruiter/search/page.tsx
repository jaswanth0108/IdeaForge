import { auth } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from 'lucide-react'

export default async function RecruiterSearchPage() {
  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Search Talent</h1>
        <p className="text-muted-foreground mt-1">Find the perfect students for your opportunities.</p>
      </div>
      <Card className="border-white/10 bg-white/[0.02]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Search className="h-5 w-5" /> Talent Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-12">Search functionality is coming soon.</p>
        </CardContent>
      </Card>
    </div>
  )
}
