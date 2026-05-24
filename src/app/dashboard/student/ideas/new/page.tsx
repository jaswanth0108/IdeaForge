import IdeaForm from '@/components/student/IdeaForm'

export default function NewIdeaPage() {
  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Share a New Idea</h1>
        <p className="text-muted-foreground mt-1">Describe your idea and find collaborators to build it with you</p>
      </div>
      <IdeaForm />
    </div>
  )
}
