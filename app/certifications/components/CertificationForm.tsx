'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Certification } from '@/lib/types'
import { portfolioAPI } from '@/lib/api'
import toast from 'react-hot-toast'

const certificationSchema = z.object({
  name: z.string().min(1, 'Certification name is required'),
  issuer: z.string().min(1, 'Issuer is required'),
  issueDate: z.string().min(1, 'Issue date is required'),
  expired: z.string().optional(),
  credentialId: z.string().optional(),
  credentialUrl: z.string().url('Please enter a valid URL').optional(),
  description: z.string().optional(),
  isActive: z.boolean(),
  displayOrder: z.number().min(0),
  skills: z.array(z.string()),
})

type CertificationFormData = z.infer<typeof certificationSchema>

interface CertificationFormProps {
  certification?: Certification
  onClose: () => void
  onSuccess: () => void
}

export default function CertificationForm({ certification, onClose, onSuccess }: CertificationFormProps) {
  const [loading, setLoading] = useState(false)
  const [skills, setSkills] = useState<string[]>(certification?.skills || [])
  const [newSkill, setNewSkill] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<CertificationFormData>({
    resolver: zodResolver(certificationSchema),
    defaultValues: {
      name: certification?.name || '',
      issuer: certification?.issuer || '',
      issueDate: certification?.issueDate ? new Date(certification.issueDate).toISOString().split('T')[0] : '',
      expired: certification?.expired ? new Date(certification.expired).toISOString().split('T')[0] : '',
      credentialId: certification?.credentialId || '',
      credentialUrl: certification?.credentialUrl || '',
      description: certification?.description || '',
      isActive: certification?.isActive ?? true,
      displayOrder: certification?.displayOrder || 0,
      skills: certification?.skills || [],
    },
  })

  useEffect(() => {
    setValue('skills', skills)
  }, [skills, setValue])

  const onSubmit = async (data: CertificationFormData) => {
    setLoading(true)
    try {
      if (certification) {
        await portfolioAPI.updateCertification(certification._id, {
          ...data,
          skills,
        })
        toast.success('Certification updated successfully')
      } else {
        await portfolioAPI.createCertification({
          ...data,
          skills,
        })
        toast.success('Certification created successfully')
      }
      onSuccess()
      onClose()
    } catch (error) {
      toast.error('Failed to save certification')
      console.error('Error saving certification:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Certification Name *
        </label>
        <input
          type="text"
          {...register('name')}
          className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., AWS Certified Solutions Architect"
        />
        {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Issuer *
        </label>
        <input
          type="text"
          {...register('issuer')}
          className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Amazon Web Services"
        />
        {errors.issuer && <p className="mt-1 text-sm text-red-400">{errors.issuer.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Issue Date *
          </label>
          <input
            type="date"
            {...register('issueDate')}
            className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.issueDate && <p className="mt-1 text-sm text-red-400">{errors.issueDate.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Expiry Date (Optional)
          </label>
          <input
            type="date"
            {...register('expired')}
            className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Credential ID
        </label>
        <input
          type="text"
          {...register('credentialId')}
          className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., UC-12345678"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Credential URL
        </label>
        <input
          type="url"
          {...register('credentialUrl')}
          className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://..."
        />
        {errors.credentialUrl && <p className="mt-1 text-sm text-red-400">{errors.credentialUrl.message}</p>}
      </div>
    
      <label className="block text-sm font-medium text-white mb-2">
        Skills
      </label>
      <div className="space-y-2">
        <div className="flex gap-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
            e.preventDefault();
            handleAddSkill();
            }
          }}
          className="flex-1 px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Add a skill"
        />
        <button
          type="button"
          onClick={handleAddSkill}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add
        </button>
        </div>
        <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
          >
            {skill}
            <button
            type="button"
            onClick={() => handleRemoveSkill(skill)}
            className="ml-2 text-blue-600 hover:text-blue-800"
            >
            ×
            </button>
          </span>
        ))}
        </div>
      </div>
    
      <div>
        <label className="block text-sm font-medium text-white mb-2">
          Description
        </label>
        <textarea
          {...register('description')}
          rows={3}
          className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Brief description of the certification..."
        />
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('isActive')}
              className="mr-2"
            />
            <span className="text-sm font-medium text-white">Active</span>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Display Order
          </label>
          <input
            type="number"
            {...register('displayOrder', { valueAsNumber: true })}
            className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-white bg-dark-600 rounded-md hover:bg-dark-500"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Saving...' : certification ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
