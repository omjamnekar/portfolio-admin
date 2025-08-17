'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi'
import { cachedSkillAPI } from '@/lib/api/skillsApi'
import { SkillCategory } from '@/lib/types'
import { toast } from 'react-hot-toast'

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingSkill, setEditingSkill] = useState<SkillCategory | null>(null)
  const [formData, setFormData] = useState({ category: '', skills: [''], description: '' })

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      setLoading(true)
      const response = await cachedSkillAPI.getSkills()
      console.log(response.data)
      setSkills(response.data.skillcategorys || [])
    } catch (error) {
      console.error('Error fetching skills:', error)
      toast.error('Failed to fetch skills')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateSkill = async () => {
    try {
      const response = await cachedSkillAPI.createSkill(formData)
      const newSkill = response.data
      if (!newSkill) {
        toast.error('API did not return skill data')
        return
      }

      setSkills(prevSkills => [...prevSkills, newSkill])
      toast.success('Skill created successfully')
      setShowModal(false)
      setFormData({ category: '', skills: [''], description: '' })
    } catch (error) {
      toast.error('Failed to create skill')
    }
  }

  const handleUpdateSkill = async (id: string, data: any) => {
    try {
      const response = await cachedSkillAPI.updateSkill(id, data)
      setSkills(skills.map(skill => skill._id === id ? response.data : skill))
      toast.success('Skill updated successfully')
      setShowModal(false)
    } catch (error) {
      toast.error('Failed to update skill ' + error)
    }
  }

  const handleDeleteSkill = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return
    
    try {
      await cachedSkillAPI.deleteSkill(id)
      setSkills(skills.filter(skill => skill._id !== id))
      toast.success('Skill deleted successfully')
    } catch (error) {
      toast.error('Failed to delete skill')
    }
  }

  const handleToggleVisibility = async (skill: SkillCategory) => {
    const updatedSkill = { ...skill, isActive: !skill.isActive }

    // Optimistic update
    setSkills(prevSkills =>
      prevSkills.map(s => s._id === skill._id ? updatedSkill : s)
    )

    try {
      const response = await cachedSkillAPI.updateSkill(skill._id, updatedSkill)

      // Only update again if API returns a new object
      if (response.data?.data) {
        setSkills(prevSkills =>
          prevSkills.map(s =>
            s._id === skill._id ? response.data.data : s
          )
        )
      }

      toast.success('Visibility updated successfully')
    } catch (error) {
      // Roll back if API fails
      setSkills(prevSkills =>
        prevSkills.map(s => s._id === skill._id ? skill : s)
      )
      toast.error('Failed to update visibility')
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Skills</h1>
            <p className="text-dark-400 mt-2">
              Manage your technical skills organized by categories
            </p>
          </div>
          <button 
            onClick={() => {
              setFormData({ category: '', skills: [''], description: '' })
              setEditingSkill(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white font-semibold shadow-lg transition-all duration-150 border border-dark-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
         
          >
            <FiPlus className="mr-2" />
            Add Skill Category
          </button>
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
        ) : skills.length === 0 ? (
          <div className="card text-center py-12">
            <h3 className="text-xl font-medium text-white mb-2">No Skills Yet</h3>
            <p className="text-dark-400 mb-6">
              Start by creating your first skill category to organize your technical skills.
            </p>
            <button 
              onClick={() => setShowModal(true)}
              className="btn-primary"
            >
              Create First Category
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.filter(Boolean).map((skill) => (
              <div key={skill._id} className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">{skill.category}</h3>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {
                        setEditingSkill(skill)
                        setFormData({
                          category: skill.category,
                          skills: skill.skills,
                          description: skill.description || ''
                        })
                        setShowModal(true)
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <FiEdit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteSkill(skill._id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <FiTrash2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleToggleVisibility(skill)}
                      className="text-gray-400 hover:text-gray-300"
                    >
                      {skill.isActive ? <FiEye size={16} /> : <FiEyeOff size={16} />}
                    </button>
                  </div>
                </div>
                
                <p className="text-dark-400 text-sm mb-4">{skill.description}</p>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-white">Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.skills.map((skillItem, index) => (
                      <span key={index} className="bg-dark-600 text-white px-2 py-1 rounded text-sm">
                        {skillItem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-dark-800 rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-white mb-4">
                {editingSkill ? 'Edit Skill Category' : 'Add Skill Category'}
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Category Name"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-dark-700 text-white rounded px-3 py-2"
                />
                <textarea
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-dark-700 text-white rounded px-3 py-2"
                  rows={3}
                />
                <div>
                  <label className="text-white text-sm">Skills (comma separated)</label>
                  <input
                    type="text"
                    placeholder="JavaScript, React, Node.js"
                    value={formData.skills.join(', ')}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value.split(',').map(s => s.trim()) })}
                    className="w-full bg-dark-700 text-white rounded px-3 py-2"
                  />
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => {
                      if (editingSkill) {
                        handleUpdateSkill(editingSkill._id, formData)
                      } else {
                        handleCreateSkill()
                      }
                    }}
                    className="flex-1 btn-primary"
                  >
                    {editingSkill ? 'Update' : 'Create'}
                  </button>
                  <button 
                    onClick={() => {
                      setShowModal(false)
                      setEditingSkill(null)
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
      </div>
    </DashboardLayout>
  )
}
