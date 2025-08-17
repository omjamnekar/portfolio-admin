'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi'
import { cachedProjectAPI } from '@/lib/api/projectsApi'
import { Project } from '@/lib/types'
import { toast } from 'react-hot-toast'
import { githubAPI } from '@/lib/api'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showGitModal, setShowGitModal] = useState(false)

  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    technologies: [] as string[],
    type: 'web' as 'web' | 'mobile' | 'desktop' | 'api' | 'other',
    status: 'planning' as 'planning' | 'in-progress' | 'completed' | 'on-hold',
    github: '',
    liveUrl: '',
    imageUrl: '',
    isFeatured: false,
    isActive: true
  })

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await cachedProjectAPI.getProjects()
      setProjects(response.data.projects || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
      toast.error('Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProject = async () => {
    try {
      const response = await cachedProjectAPI.createProject(formData)
      const newProject = response.data
      if (!newProject) {
        toast.error('API did not return project data')
        return
      }

      setProjects(prevProjects => [...prevProjects, newProject])
      toast.success('Project created successfully')
      setShowModal(false)
      resetForm()
    } catch (error) {
      toast.error('Failed to create project')
    }
  }

// syncSingleRepo

  const handleFetchGitHubProject = async (repoName: string, isFeatured: boolean) => {
    try {
      const response = await githubAPI.syncSingleRepo(repoName)
      const newProject = response.data.repo
        const transformedProject: Project = {
          _id: newProject._id || '',
          name: newProject.title || '',
          description: newProject.description || '',
          technologies: Array.isArray(newProject.techStack) && newProject.techStack.length > 0
            ? newProject.techStack
            : (typeof newProject.language === 'string'
                ? newProject.language.split(',').map((t: string) => t.trim()).filter(Boolean)
                : []),
          type: (newProject.type as Project['type']) || 'web',
          status: (newProject.status as Project['status']) || 'planning',
          github: newProject.githubUrl || '',
          liveUrl: newProject.liveUrl || '',
          imageUrl: newProject.imageUrl || '',
          isFeatured: typeof newProject.isFeatured === 'boolean' ? newProject.isFeatured : false,
          isActive: typeof newProject.isActive === 'boolean' ? newProject.isActive : true,
          displayOrder: typeof newProject.displayOrder === 'number' ? newProject.displayOrder : 0,
          startDate: newProject.startDate || '',
          endDate: newProject.endDate || '',
          createdAt: newProject.createdAt || '',
          updatedAt: newProject.updatedAt || '',
        }

      if (!transformedProject) {
        toast.error('API did not return project data')
        return
      }
      transformedProject.isFeatured =isFeatured;
      setProjects(prevProjects => [...prevProjects, transformedProject])
      toast.success('Project created successfully')
      setShowGitModal(false)
      resetForm()
    } catch (error) {
      toast.error('Failed to create project')
    }
  }

  const handleUpdateProject = async (id: string, data: any) => {
    try {
      const response = await cachedProjectAPI.updateProject(id, data)
      setProjects(projects.map(project => project._id === id ? response.data : project))
      toast.success('Project updated successfully')
      setShowModal(false)
      resetForm()
    } catch (error) {
      toast.error('Failed to update project')
    }
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    
    try {
      await cachedProjectAPI.deleteProject(id)
      setProjects(projects.filter(project => project._id !== id))
      toast.success('Project deleted successfully')
    } catch (error) {
      toast.error('Failed to delete project')
    }
  }

  const handleToggleFeatured = async (project: Project) => {
    try {
      await cachedProjectAPI.toggleProjectFeatured(project._id)
      setProjects(projects.map(p => 
        p._id === project._id ? { ...p, isFeatured: !p.isFeatured } : p
      ))
      toast.success('Featured status updated successfully')
    } catch (error) {
      toast.error('Failed to update featured status')
    }
  }

  // const handleToggleVisibility = async (project: Project) => {
  //   const updatedProject = { ...project, isActive: !project.isActive }

  //   // Optimistic update
  //   setProjects(prevProjects =>
  //     prevProjects.map(p => p._id === project._id ? updatedProject : p)
  //   )

  //   try {
  //     const response = await cachedProjectAPI.updateProject(project._id, updatedProject)
  //     toast.success('Visibility updated successfully')
  //   } catch (error) {
  //     // Roll back if API fails
  //     setProjects(prevProjects =>
  //       prevProjects.map(p => p._id === project._id ? project : p)
  //     )
  //     toast.error('Failed to update visibility')
  //   }
  // }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      technologies: [],
      type: 'web',
      status: 'planning',
      github: '',
      liveUrl: '',
      imageUrl: '',
      isFeatured: false,
      isActive: true
    })
    setEditingProject(null)
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'planning': 'bg-yellow-500/20 text-yellow-400',
      'in-progress': 'bg-blue-500/20 text-blue-400',
      'completed': 'bg-green-500/20 text-green-400',
      'on-hold': 'bg-red-500/20 text-red-400'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-500/20 text-gray-400'
  }

  const getTypeColor = (type: string) => {
    const colors = {
      'web': 'bg-purple-500/20 text-purple-400',
      'mobile': 'bg-indigo-500/20 text-indigo-400',
      'desktop': 'bg-pink-500/20 text-pink-400',
      'api': 'bg-orange-500/20 text-orange-400',
      'other': 'bg-gray-500/20 text-gray-400'
    }
    return colors[type as keyof typeof colors] || 'bg-gray-500/20 text-gray-400'
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Projects</h1>
            <p className="text-dark-400 mt-2">
              Manage your development projects and showcase your work
            </p>
          </div>

         <div className='flex  gap-5'>
          <button
            onClick={() => {
              resetForm()
              setShowGitModal(true)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white font-semibold shadow-lg transition-all duration-150 border border-dark-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <FiPlus className="text-lg" />
            Add Github Project
          </button>

          <button
            onClick={() => {
              resetForm()
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white font-semibold shadow-lg transition-all duration-150 border border-dark-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <FiPlus className="text-lg" />
            Add Project
          </button></div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-dark-600 rounded mb-2"></div>
                <div className="h-3 bg-dark-600 rounded mb-1"></div>
                <div className="h-3 bg-dark-600 rounded"></div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="card text-center py-12">
            <h3 className="text-xl font-medium text-white mb-2">No Projects Yet</h3>
            <p className="text-dark-400 mb-6">
              Start by creating your first project to showcase your work.
            </p>
            <button 
              onClick={() => setShowModal(true)}
              className="btn-primary"
            >
              Create First Project
            </button>
          </div>
        ) : (

      <>
       <div className="flex items-center mb-2">
            <span className="text-yellow-400 font-semibold text-lg mr-2">Featured project</span>
            <span className="text-dark-400 text-sm">(highlighted below)</span>
          </div>  
      
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             
            {projects
              .filter(Boolean)
              .filter(project => project.isFeatured === true)
              .map((project) => {
                return (
                  <div key={project._id} className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setEditingProject(project)
                            setFormData({
                              name: project.name,
                              description: project.description,
                              technologies: project.technologies,
                              type: project.type,
                              status: project.status,
                              github: project.github || '',
                              liveUrl: project.liveUrl || '',
                              imageUrl: project.imageUrl || '',
                              isFeatured: project.isFeatured,
                              isActive: project.isActive
                            })
                            setShowModal(true)
                          }}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          <FiEdit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteProject(project._id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <FiTrash2 size={16} />
                        </button>
                        {/* <button 
                          onClick={() => handleToggleVisibility(project)}
                          className="text-gray-400 hover:text-gray-300"
                        >
                          {project.isActive ? <FiEye size={16} /> : <FiEyeOff size={16} />}
                        </button> */}
                      </div>
                    </div>
                    
                    <p className="text-dark-400 text-sm mb-4">{project.description}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className={`px-2 py-1 rounded text-xs ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs ${getTypeColor(project.type)}`}>
                        {project.type}
                      </span>
                      {project.isFeatured && (
                        <span className="px-2 py-1 rounded text-xs bg-yellow-500/20 text-yellow-400">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      <h4 className="text-sm font-medium text-white">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech: string, index: number) => (
                          <span key={index} className="bg-dark-600 text-white px-2 py-1 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm"
                        >
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-green-400 hover:text-green-300 text-sm"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
          </div>
      
       <div className="flex items-center mb-2">
            <span className="text-white-400 font-semibold text-lg mr-2">Stagging project</span>
            <span className="text-dark-400 text-sm">(other below)</span>
          </div>  
      
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             
            {projects
              .filter(Boolean)
              .filter(project => project.isFeatured === false)
              .map((project) => {
                return (
                  <div key={project._id} className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => {
                            setEditingProject(project)
                            setFormData({
                              name: project.name,
                              description: project.description,
                              technologies: project.technologies,
                              type: project.type,
                              status: project.status,
                              github: project.github || '',
                              liveUrl: project.liveUrl || '',
                              imageUrl: project.imageUrl || '',
                              isFeatured: project.isFeatured,
                              isActive: project.isActive
                            })
                            setShowModal(true)
                          }}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          <FiEdit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteProject(project._id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <FiTrash2 size={16} />
                        </button>
                        {/* <button 
                          onClick={() => handleToggleVisibility(project)}
                          className="text-gray-400 hover:text-gray-300"
                        >
                          {project.isActive ? <FiEye size={16} /> : <FiEyeOff size={16} />}
                        </button> */}
                      </div>
                    </div>
                    
                    <p className="text-dark-400 text-sm mb-4">{project.description}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className={`px-2 py-1 rounded text-xs ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs ${getTypeColor(project.type)}`}>
                        {project.type}
                      </span>
                      {project.isFeatured && (
                        <span className="px-2 py-1 rounded text-xs bg-yellow-500/20 text-yellow-400">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      <h4 className="text-sm font-medium text-white">Technologies:</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech: string, index: number) => (
                          <span key={index} className="bg-dark-600 text-white px-2 py-1 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 text-sm"
                        >
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-green-400 hover:text-green-300 text-sm"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
          </div>
      
      
      </>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-dark-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-white mb-4">
                {editingProject ? 'Edit Project' : 'Add Project'}
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white text-sm">Project Name</label>
                    <input
                      type="text"
                      placeholder="Portfolio Backend API"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                      className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    >
                      <option value="web">Web</option>
                      <option value="mobile">Mobile</option>
                      <option value="desktop">Desktop</option>
                      <option value="api">API</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-white text-sm">Description</label>
                  <textarea
                    placeholder="Comprehensive backend API for portfolio management"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="text-white text-sm">Technologies (comma separated)</label>
                  <input
                    type="text"
                    placeholder="Node.js, Express.js, MongoDB, TypeScript"
                    value={formData.technologies.join(', ')}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value.split(',').map(s => s.trim()).filter(s => s) })}
                    className="w-full bg-dark-700 text-white rounded px-3 py-2"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white text-sm">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    >
                      <option value="planning">Planning</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="on-hold">On Hold</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-white text-sm">GitHub URL</label>
                    <input
                      type="url"
                      placeholder="https://github.com/username/project"
                      value={formData.github}
                      onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                      className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white text-sm">Live URL</label>
                    <input
                      type="url"
                      placeholder="https://your-project.com"
                      value={formData.liveUrl}
                      onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                      className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-white text-sm">Image URL</label>
                    <input
                      type="url"
                      placeholder="https://your-image-url.com"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full bg-dark-700 text-white rounded px-3 py-2"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center text-white">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="mr-2"
                    />
                    Featured Project
                  </label>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      if (editingProject) {
                        handleUpdateProject(editingProject._id, formData)
                      } else {
                        handleCreateProject()
                      }
                    }}
                    className="flex-1 btn-primary"
                  >
                    {editingProject ? 'Update' : 'Create'}
                  </button>
                  <button 
                    onClick={() => {
                      setShowModal(false)
                      resetForm()
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showGitModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-dark-800 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-white mb-4">Add GitHub Project</h2>
              <div className="space-y-4">
          <div className='flex flex-column gap-30'>
            <label className="text-white text-sm">Repository Name</label>
            <input
              type="text"
              placeholder="repo name"
              value={formData.github}
              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              className="w-full bg-dark-700 text-white rounded px-3 py-2"
            />
          </div>
          <div className="flex items-center space-x-4">
            <label className="flex items-center text-white">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                className="mr-2"
              />
              Featured Project
            </label>
          </div>
          <div className="flex space-x-3">
           
            <button
              onClick={() => {
                setShowGitModal(false)
                resetForm()
              }}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
           <button
              onClick={() => {
                if (!formData.github) {
            toast.error('Repository name is required')
            return
                }
                handleFetchGitHubProject(formData.github, formData.isFeatured)
              }}
              className="flex-1 btn-primary"
            >
              Add
            </button>
          
          </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
