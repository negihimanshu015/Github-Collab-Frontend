import { useParams } from 'react-router-dom'
import ProjectDetails from '@/components/projects/ProjectDetails'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()

  if (!id) {
    return <div>Project ID is required</div>
  }

  return (
    <div className="container py-8">
      <Link to="/projects">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>
      </Link>
      <ProjectDetails projectId={id} />
    </div>
  )
}

