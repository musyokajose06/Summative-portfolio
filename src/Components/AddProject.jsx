import React, { useState } from 'react'

const AddProject = ({ onAddProject }) => {
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!projectName || !projectDescription) {
      alert('Please enter a project name and description')
      return
    }
    onAddProject({ projectName: projectName.trim(), projectDescription: projectDescription.trim() })
    setProjectName('')
    setProjectDescription('')
  }

  return (
    <>
        <div class="flex flex-col items-center justify-center mt-4 border border-black-500 p-4 rounded-md">
        <h2 class="text-2xl font-bold mb-2">Add a New Project</h2>
        <form class="flex flex-col gap-4 items-center justify-center" onSubmit={handleSubmit}>
            <label class="flex flex-col items-start gap-2">
            Project Name:
            <input type="text" name="projectName" value={projectName} onChange={(e) => setProjectName(e.target.value)} class="w-100 border border-gray-500 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </label>
            <label class="flex flex-col items-start gap-2">
            Project Description:
            <textarea name="projectDescription" value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} class="w-100 border border-gray-500 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </label>
            <button type="submit" class="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Add Project
            </button>
        </form>
        </div>
    </>
  )
}

export default AddProject;