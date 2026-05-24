import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import StudentProfileForm from '@/components/student/StudentProfileForm'

export default async function StudentProfilePage() {
  const session = await auth()
  const userId = session!.user.id

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { studentProfile: true },
  })

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <p className="text-muted-foreground mt-1">Complete your profile to get discovered by recruiters</p>
      </div>
      <StudentProfileForm user={user as any} />
    </div>
  )
}
