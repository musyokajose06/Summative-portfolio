import React from 'react'

const Projects = ({ project , onDelete }) => {
    return (
        <li class="border border-gray-500 rounded-md p-4 mb-4 w-full">
            <div class="flex justify-between">
                <h3 class="text-xl font-bold">
                    {project.projectName}
                </h3>
                <button onClick={() => onDelete(project.id)}
                    class="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500">
                    Delete
                </button>
            </div>

            <p>
                {project.projectDescription}
            </p>
        </li>
    )
}

export default Projects;