import React, { useState } from 'react'
import { User, Settings, CreditCard, Bell, Shield, HelpCircle, LogOut, Edit, Save, X } from 'lucide-react'
import Card from './ui/Card'
import { useApp } from '../App'

const UserProfile = () => {
  const { user, setUser } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email
  })

  const [familyMembers, setFamilyMembers] = useState(user.familyMembers)
  const [editingMember, setEditingMember] = useState(null)

  const handleSaveProfile = () => {
    setUser({ ...user, ...editForm })
    setIsEditing(false)
  }

  const handleAddFamilyMember = () => {
    const newMember = {
      memberId: Date.now(),
      name: '',
      role: 'child',
      dietaryPreferences: [],
      allergies: []
    }
    setFamilyMembers([...familyMembers, newMember])
    setEditingMember(newMember.memberId)
  }

  const handleSaveFamilyMember = (memberId, memberData) => {
    setFamilyMembers(familyMembers.map(member => 
      member.memberId === memberId ? { ...member, ...memberData } : member
    ))
    setEditingMember(null)
    // Update user context
    setUser({ ...user, familyMembers })
  }

  const handleDeleteFamilyMember = (memberId) => {
    setFamilyMembers(familyMembers.filter(member => member.memberId !== memberId))
    setUser({ ...user, familyMembers: familyMembers.filter(member => member.memberId !== memberId) })
  }

  const subscriptionFeatures = {
    free: ['Basic meal planning', 'Limited community access', 'Basic calendar sync'],
    premium: ['AI-powered meal planning', 'Full community access', 'Expert Q&A sessions', 'Advanced mindfulness library', 'Priority support'],
    family: ['All premium features', 'Up to 5 family members', 'Shared family calendar', 'Family meal preferences', 'Multiple user accounts']
  }

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-textPrimary mb-2">Profile Settings</h1>
          <p className="text-textSecondary">Manage your account and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="xl:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-textPrimary flex items-center">
                <User className="w-5 h-5 mr-2" />
                Personal Information
              </h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center text-primary hover:text-primary/80 text-sm"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSaveProfile}
                    className="flex items-center text-green-600 hover:text-green-700 text-sm"
                  >
                    <Save className="w-4 h-4 mr-1" />
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setEditForm({ firstName: user.firstName, lastName: user.lastName, email: user.email })
                    }}
                    className="flex items-center text-red-600 hover:text-red-700 text-sm"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.firstName}
                      onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-textSecondary">{user.firstName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.lastName}
                      onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-textSecondary">{user.lastName}</p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ) : (
                  <p className="text-textSecondary">{user.email}</p>
                )}
              </div>
            </div>
          </Card>

          {/* Family Members */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-textPrimary">Family Members</h3>
              <button
                onClick={handleAddFamilyMember}
                className="flex items-center text-primary hover:text-primary/80 text-sm"
              >
                Add Member
              </button>
            </div>

            <div className="space-y-4">
              {familyMembers.map((member) => (
                <div key={member.memberId} className="border border-gray-200 rounded-lg p-4">
                  {editingMember === member.memberId ? (
                    <FamilyMemberForm
                      member={member}
                      onSave={(memberData) => handleSaveFamilyMember(member.memberId, memberData)}
                      onCancel={() => setEditingMember(null)}
                      onDelete={() => handleDeleteFamilyMember(member.memberId)}
                    />
                  ) : (
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-textPrimary">{member.name}</h4>
                        <p className="text-sm text-textSecondary capitalize">{member.role}</p>
                        {member.dietaryPreferences.length > 0 && (
                          <p className="text-xs text-green-600 mt-1">
                            Preferences: {member.dietaryPreferences.join(', ')}
                          </p>
                        )}
                        {member.allergies.length > 0 && (
                          <p className="text-xs text-red-600 mt-1">
                            Allergies: {member.allergies.join(', ')}
                          </p>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditingMember(member.memberId)}
                          className="text-primary hover:text-primary/80 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteFamilyMember(member.memberId)}
                          className="text-red-600 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Subscription */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-textPrimary flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Subscription
              </h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                user.subscriptionTier === 'premium' ? 'bg-primary text-white' :
                user.subscriptionTier === 'family' ? 'bg-accent text-white' :
                'bg-gray-100 text-textSecondary'
              }`}>
                {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-textPrimary mb-2">Current Features</h4>
                <ul className="space-y-1">
                  {subscriptionFeatures[user.subscriptionTier].map((feature, index) => (
                    <li key={index} className="text-sm text-textSecondary flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {user.subscriptionTier !== 'family' && (
                <div className="pt-4 border-t border-gray-200">
                  <button className="w-full px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors">
                    {user.subscriptionTier === 'free' ? 'Upgrade to Premium' : 'Upgrade to Family Plan'}
                  </button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Settings Menu */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Quick Settings</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center px-4 py-3 text-left rounded-md hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5 mr-3 text-textSecondary" />
                <span className="text-textPrimary">Notifications</span>
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left rounded-md hover:bg-gray-100 transition-colors">
                <Shield className="w-5 h-5 mr-3 text-textSecondary" />
                <span className="text-textPrimary">Privacy & Security</span>
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left rounded-md hover:bg-gray-100 transition-colors">
                <Settings className="w-5 h-5 mr-3 text-textSecondary" />
                <span className="text-textPrimary">App Preferences</span>
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left rounded-md hover:bg-gray-100 transition-colors">
                <HelpCircle className="w-5 h-5 mr-3 text-textSecondary" />
                <span className="text-textPrimary">Help & Support</span>
              </button>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Account Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center px-4 py-3 text-left rounded-md hover:bg-red-50 transition-colors text-red-600">
                <LogOut className="w-5 h-5 mr-3" />
                <span>Sign Out</span>
              </button>
            </div>
          </Card>

          {/* Usage Stats */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">This Month</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Meal Plans Created</span>
                <span className="text-sm font-medium text-textPrimary">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Calendar Events</span>
                <span className="text-sm font-medium text-textPrimary">47</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Mindfulness Sessions</span>
                <span className="text-sm font-medium text-textPrimary">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-textSecondary">Community Posts</span>
                <span className="text-sm font-medium text-textPrimary">8</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Family Member Form Component
const FamilyMemberForm = ({ member, onSave, onCancel, onDelete }) => {
  const [formData, setFormData] = useState({
    name: member.name,
    role: member.role,
    dietaryPreferences: member.dietaryPreferences || [],
    allergies: member.allergies || []
  })

  const roles = ['child', 'partner', 'other']
  const commonPreferences = ['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'low-carb']
  const commonAllergies = ['nuts', 'eggs', 'dairy', 'shellfish', 'soy', 'wheat']

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name.trim()) {
      onSave(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">Role</label>
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {roles.map(role => (
            <option key={role} value={role}>{role.charAt(0).toUpperCase() + role.slice(1)}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">Dietary Preferences</label>
        <div className="flex flex-wrap gap-2">
          {commonPreferences.map(pref => (
            <label key={pref} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.dietaryPreferences.includes(pref)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData({
                      ...formData,
                      dietaryPreferences: [...formData.dietaryPreferences, pref]
                    })
                  } else {
                    setFormData({
                      ...formData,
                      dietaryPreferences: formData.dietaryPreferences.filter(p => p !== pref)
                    })
                  }
                }}
                className="mr-2"
              />
              <span className="text-sm text-textSecondary">{pref}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">Allergies</label>
        <div className="flex flex-wrap gap-2">
          {commonAllergies.map(allergy => (
            <label key={allergy} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.allergies.includes(allergy)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData({
                      ...formData,
                      allergies: [...formData.allergies, allergy]
                    })
                  } else {
                    setFormData({
                      ...formData,
                      allergies: formData.allergies.filter(a => a !== allergy)
                    })
                  }
                }}
                className="mr-2"
              />
              <span className="text-sm text-textSecondary">{allergy}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={() => onDelete(member.memberId)}
          className="text-red-600 hover:text-red-700 text-sm"
        >
          Delete
        </button>
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1 border border-gray-300 text-textPrimary rounded-md hover:bg-gray-50 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-3 py-1 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors text-sm"
          >
            Save
          </button>
        </div>
      </div>
    </form>
  )
}

export default UserProfile