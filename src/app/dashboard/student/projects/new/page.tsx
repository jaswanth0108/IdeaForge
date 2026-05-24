import ProjectForm from '@/components/student/ProjectForm'

export default function NewProjectPage() {
  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Add New Project</h1>
        <p className="text-muted-foreground mt-1">Showcase your work to recruiters and collaborators</p>
      </div>
      <ProjectForm />
    </div>
  )
}
