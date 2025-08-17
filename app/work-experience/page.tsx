'use client'

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { FiBriefcase, FiPlus, FiEdit3, FiTrash2 } from 'react-icons/fi';
import { cachedWorkExperienceAPI } from '@/lib/api/workExperienceApi';
import { WorkExperience } from '@/lib/types';

export default function WorkExperiencePage() {
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [editingExperience, setEditingExperience] = useState<WorkExperience | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<WorkExperience>>({
    role: '',
    company: '',
    period: '',
    location: '',
    description: '',
    technologies: [],
    achievements: [],
    isCurrentRole: false,
    isActive: true,
    displayOrder: 0,
  });

  useEffect(() => {
    fetchWorkExperiences();
  }, []);

  const fetchWorkExperiences = async () => {
    try {
      setLoading(true);
      const response = await cachedWorkExperienceAPI.getWorkExperiences();
      setWorkExperiences(response.data.workexperiences);
      setError(null);
    } catch (err) {
      setError('Failed to fetch work experiences');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingExperience) {
        // Update existing experience
        await cachedWorkExperienceAPI.updateWorkExperience(editingExperience._id, formData);
      } else {
        // Create new experience
        await cachedWorkExperienceAPI.createWorkExperience(formData);
      }
      
      await fetchWorkExperiences();
      resetForm();
      setShowDialog(false);
    } catch (err) {
      setError('Failed to save work experience');
      console.error(err);
    }
  };

  const handleEdit = (experience: WorkExperience) => {
    setEditingExperience(experience);
    setFormData({
      role: experience.role,
      company: experience.company,
      period: experience.period,
      location: experience.location,
      description: experience.description,
      technologies: experience.technologies,
      achievements: experience.achievements,
      isCurrentRole: experience.isCurrentRole,
      isActive: experience.isActive,
      displayOrder: experience.displayOrder,
    });
    setShowDialog(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this work experience?')) {
      try {
        await cachedWorkExperienceAPI.deleteWorkExperience(id);
        await fetchWorkExperiences();
      } catch (err) {
        setError('Failed to delete work experience');
        console.error(err);
      }
    }
  };

  const resetForm = () => {
    setEditingExperience(null);
    setFormData({
      role: '',
      company: '',
      period: '',
      location: '',
      description: '',
      technologies: [],
      achievements: [],
      isCurrentRole: false,
      isActive: true,
      displayOrder: 0,
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleArrayInputChange = (field: 'technologies' | 'achievements', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value.split(',').map(item => item.trim()).filter(Boolean)
    }));
  };

  const handleArrayItemChange = (field: 'technologies' | 'achievements', index: number, value: string) => {
    setFormData(prev => {
      const newArray = [...(prev[field] || [])];
      newArray[index] = value;
      return { ...prev, [field]: newArray };
    });
  };

  const addArrayItem = (field: 'technologies' | 'achievements') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field] || []), '']
    }));
  };

  const removeArrayItem = (field: 'technologies' | 'achievements', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== index)
    }));
  };

  return (
    <DashboardLayout>
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400">
          {error}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Work Experience</h1>
              <p className="text-dark-400 mt-2">
                Manage your professional work history and achievements
              </p>
            </div>
            <button
              className="btn-primary flex items-center"
              onClick={() => {
                resetForm();
                setShowDialog(true);
              }}
            >
              <FiPlus className="mr-2" />
              Add Experience
            </button>
          </div>

          {/* Work Experience List */}
          <div className="grid gap-4">
            {workExperiences.length > 0 ? (
              workExperiences.map((experience) => (
                <div key={experience._id} className="card p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
                      <p className="text-blue-400 font-medium">{experience.company}</p>
                      <p className="text-dark-400">{experience.period} • {experience.location}</p>
                      
                      <p className="text-dark-300 mt-2">{experience.description}</p>
                      
                      {experience.technologies.length > 0 && (
                        <div className="mt-3">
                          <p className="text-sm text-dark-400 mb-1">Technologies:</p>
                          <div className="flex flex-wrap gap-2">
                            {experience.technologies.map((tech, index) => (
                              <span key={index} className="px-2 py-1 bg-dark-700 text-xs rounded">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {experience.achievements.length > 0 && (
                        <div className="mt-3">
                          <p className="text-sm text-dark-400 mb-1">Key Achievements:</p>
                          <ul className="list-disc list-inside text-sm text-dark-300">
                            {experience.achievements.map((achievement, index) => (
                              <li key={index}>{achievement}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {experience.isCurrentRole && (
                        <span className="mt-2 inline-block px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded">
                          Current Role
                        </span>
                      )}
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => handleEdit(experience)}
                        className="p-2 text-blue-400 hover:text-blue-300"
                        title="Edit"
                      >
                        <FiEdit3 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(experience._id)}
                        className="p-2 text-red-400 hover:text-red-300"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="card text-center py-12">
                <FiBriefcase className="mx-auto h-16 w-16 text-dark-400 mb-4" />
                <h3 className="text-xl font-medium text-white mb-2">No Work Experience Found</h3>
                <p className="text-dark-400 mb-6">
                  Add your work experience to showcase your professional journey.
                </p>
                <button
                  className="btn-primary"
                  onClick={() => {
                    resetForm();
                    setShowDialog(true);
                  }}
                >
                  Add Your First Experience
                </button>
              </div>
            )}
          </div>

          {/* Dialog */}
          {showDialog && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-dark-800 p-6 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold text-white mb-4">
                  {editingExperience ? 'Edit Work Experience' : 'Add Work Experience'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-1">Role</label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 rounded bg-dark-700 text-white border border-dark-600"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-1">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 rounded bg-dark-700 text-white border border-dark-600"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-1">Period</label>
                      <input
                        type="text"
                        name="period"
                        value={formData.period || ''}
                        onChange={handleInputChange}
                        placeholder="e.g., Jan 2022 - Present"
                        className="w-full p-2 rounded bg-dark-700 text-white border border-dark-600"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-1">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 rounded bg-dark-700 text-white border border-dark-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-1">Description</label>
                    <textarea
                      name="description"
                      value={formData.description || ''}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full p-2 rounded bg-dark-700 text-white border border-dark-600"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-1">Technologies</label>
                    <div className="space-y-2">
                      {(formData.technologies || []).map((tech, index) => (
                        <div key={index} className="flex space-x-2">
                          <input
                            type="text"
                            value={tech}
                            onChange={(e) => handleArrayItemChange('technologies', index, e.target.value)}
                            className="flex-1 p-2 rounded bg-dark-700 text-white border border-dark-600"
                            placeholder="Technology"
                          />
                          <button
                            type="button"
                            onClick={() => removeArrayItem('technologies', index)}
                            className="px-3 py-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addArrayItem('technologies')}
                        className="btn-secondary text-sm"
                      >
                        + Add Technology
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark-300 mb-1">Achievements</label>
                    <div className="space-y-2">
                      {(formData.achievements || []).map((achievement, index) => (
                        <div key={index} className="flex space-x-2">
                          <input
                            type="text"
                            value={achievement}
                            onChange={(e) => handleArrayItemChange('achievements', index, e.target.value)}
                            className="flex-1 p-2 rounded bg-dark-700 text-white border border-dark-600"
                            placeholder="Achievement"
                          />
                          <button
                            type="button"
                            onClick={() => removeArrayItem('achievements', index)}
                            className="px-3 py-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addArrayItem('achievements')}
                        className="btn-secondary text-sm"
                      >
                        + Add Achievement
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="isCurrentRole"
                          checked={formData.isCurrentRole || false}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <span className="text-sm text-dark-300">Current Role</span>
                      </label>
                    </div>
                    
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="isActive"
                          checked={formData.isActive !== false}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <span className="text-sm text-dark-300">Active</span>
                      </label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-dark-300 mb-1">Display Order</label>
                      <input
                        type="number"
                        name="displayOrder"
                        value={formData.displayOrder || 0}
                        onChange={handleInputChange}
                        className="w-full p-2 rounded bg-dark-700 text-white border border-dark-600"
                        min="0"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        resetForm();
                        setShowDialog(false);
                      }}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      {editingExperience ? 'Update' : 'Add'} Experience
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
