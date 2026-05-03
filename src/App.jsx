import { useState } from 'react'
import Header from './Components/Header'
import AddProject from './Components/AddProject'
import DisplayProjects from './Components/DisplayProjects'

const SeedProjects = [
  {
    id: 1,
    projectName: 'Personal Portfolio Website',
    projectDescription: 'A personal website to showcase my projects and skills, built with React and Tailwind CSS.'
  },
  {
    id: 2,
    projectName: 'Weather App',
    projectDescription: 'A weather forecasting app that provides real-time weather updates using the OpenWeatherMap API.'
  },
  {
    id: 3,
    projectName: 'Task Manager',
    projectDescription: 'A task management application that allows users to create, update, and delete tasks, built with React and Node.js.'
  }
]

const App = () => {
  const [projects, setProjects] = useState(SeedProjects)
  const [nextId, setNextId] = useState(SeedProjects.length + 1)

  function handleAddProject(newProject) {
    const projectWithId = { ...newProject, id: nextId }
    setProjects([...projects, projectWithId])
    setNextId(nextId + 1)
  }

   function handleDeleteProject(id) {
    setProjects(projects.filter(project => project.id !== id))
  }

  return (
    <>
      <div class="flex flex-col items-center justify-center">
        <Header />
      </div>
      <div class="flex flex-col items-center justify-center mt-4">
        <AddProject onAddProject={handleAddProject} />
      </div>
      <div className="DisplayProjects" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '20px',
      }}>
        <DisplayProjects projects={projects} onDeleteProject={handleDeleteProject} />
      </div>
    </>
  )
}

export default App;