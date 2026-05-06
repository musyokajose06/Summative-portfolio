import React, { useState } from 'react'
import Projects from './Projects'

const DisplayProjects = ({ projects, onDeleteProject }) => {
    const [searchTerm, setSearchTerm] = useState('')

    const filteredProjects = projects.filter((project) =>
        project.projectName.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div class="flex flex-col items-center justify-center mt-4 border border-black-500 p-4 rounded-md w-full max-w-2xl mb-4">
            <h2 class="text-2xl font-bold mb-2">Projects</h2>
            <input 
                type="text" 
                placeholder="Search projects..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                class="mb-4 w-100 border border-gray-500 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
            <ul>
                {filteredProjects.map((project) => (
                    <Projects key={project.id} project={project} onDelete={onDeleteProject} />
                ))}
            </ul>
        </div>
    )
}

export default DisplayProjects;