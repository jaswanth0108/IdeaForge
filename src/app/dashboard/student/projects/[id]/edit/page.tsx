import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import ProjectForm from '@/components/student/ProjectForm'

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/login')
  }

  const { id } = await params

  const project = await prisma.project.findUnique({
    where: {
      id,
      authorId: session.user.id,
    },
  })

  if (!project) {
    redirect('/dashboard/student/projects')
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Edit Project</h1>
        <p className="text-muted-foreground mt-1">Update your project details and showcase your progress</p>
      </div>
      <ProjectForm project={project as any} isEdit={true} />
    </div>
  )
}
