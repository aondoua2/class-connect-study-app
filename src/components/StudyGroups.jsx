import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Users, Calendar, Clock, BookOpen, MessageCircle, Settings, Trash2, Edit, UserPlus } from 'lucide-react'

const StudyGroups = ({ user }) => {
  const [groups, setGroups] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Mock data - in a real app, this would come from an API
  const mockGroups = [
    {
      id: '1',
      name: 'Biology 101 Study Group',
      description: 'Weekly study sessions for Biology 101 midterm preparation',
      class: 'Biology 101',
      members: [
        { id: '1', name: 'Sarah Johnson', email: 'sarah.j@university.edu', isAdmin: true },
        { id: '2', name: 'Mike Chen', email: 'mike.chen@university.edu', isAdmin: false },
        { id: '3', name: 'Emily Rodriguez', email: 'emily.r@university.edu', isAdmin: false }
      ],
      schedule: [
        { day: 'Monday', time: '2:00 PM', location: 'Library Room 201' },
        { day: 'Wednesday', time: '2:00 PM', location: 'Library Room 201' },
        { day: 'Friday', time: '2:00 PM', location: 'Library Room 201' }
      ],
      nextSession: {
        day: 'Monday',
        date: '2024-01-15',
        time: '2:00 PM',
        topic: 'Cell Biology Review',
        location: 'Library Room 201'
      },
      isAdmin: true,
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      name: 'Chemistry Study Squad',
      description: 'Advanced chemistry problem solving and lab preparation',
      class: 'Chemistry 201',
      members: [
        { id: '4', name: 'David Kim', email: 'david.kim@university.edu', isAdmin: true },
        { id: '5', name: 'Lisa Wang', email: 'lisa.wang@university.edu', isAdmin: false },
        { id: '1', name: 'You', email: user.email, isAdmin: false }
      ],
      schedule: [
        { day: 'Tuesday', time: '3:00 PM', location: 'Chemistry Lab 3' },
        { day: 'Thursday', time: '3:00 PM', location: 'Chemistry Lab 3' }
      ],
      nextSession: {
        day: 'Tuesday',
        date: '2024-01-16',
        time: '3:00 PM',
        topic: 'Organic Chemistry Mechanisms',
        location: 'Chemistry Lab 3'
      },
      isAdmin: false,
      createdAt: '2024-01-05'
    }
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setGroups(mockGroups)
      setIsLoading(false)
    }, 1000)
  }, [])

  const handleLeaveGroup = (groupId) => {
    setGroups(groups.filter(group => group.id !== groupId))
  }

  const handleDeleteGroup = (groupId) => {
    setGroups(groups.filter(group => group.id !== groupId))
  }

  const GroupCard = ({ group }) => (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">{group.name}</h3>
          <p className="text-gray-400 text-sm mb-2">{group.description}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-300">
            <span className="flex items-center space-x-1">
              <BookOpen className="w-4 h-4" />
              <span>{group.class}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{group.members.length} members</span>
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {group.isAdmin && (
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={() => group.isAdmin ? handleDeleteGroup(group.id) : handleLeaveGroup(group.id)}
            className="p-2 text-red-400 hover:text-red-300 transition-colors"
          >
            {group.isAdmin ? <Trash2 className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Next Session */}
      {group.nextSession && (
        <div className="mb-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Next Session</span>
          </div>
          <div className="text-white">
            <div className="font-semibold">{group.nextSession.topic}</div>
            <div className="text-sm text-gray-300">
              {group.nextSession.day}, {group.nextSession.date} at {group.nextSession.time}
            </div>
            <div className="text-sm text-gray-300">{group.nextSession.location}</div>
          </div>
        </div>
      )}

      {/* Schedule */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-300 mb-2">Regular Schedule</h4>
        <div className="space-y-1">
          {group.schedule.map((session, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm text-gray-300">
              <Clock className="w-3 h-3" />
              <span>{session.day} {session.time}</span>
              <span className="text-gray-500">•</span>
              <span>{session.location}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Members */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-300 mb-2">Members</h4>
        <div className="flex flex-wrap gap-2">
          {group.members.map((member) => (
            <div key={member.id} className="flex items-center space-x-2 px-3 py-1 bg-white/5 rounded-full">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-700 flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <span className="text-sm text-gray-300">
                {member.name}
                {member.isAdmin && <span className="text-blue-400 ml-1">(Admin)</span>}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all">
          <MessageCircle className="w-4 h-4" />
          <span>Chat</span>
        </button>
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors">
          <Calendar className="w-4 h-4" />
          <span>Schedule</span>
        </button>
      </div>
    </div>
  )

  if (isLoading) {
    return (
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading your study groups...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Study Groups</h1>
            <p className="text-gray-400 text-lg">Manage your study groups and sessions</p>
          </div>
          <Link
            to="/create-group"
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>Create Group</span>
          </Link>
        </div>

        {/* Groups */}
        {groups.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {groups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Users className="w-24 h-24 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-300 mb-4">No study groups yet</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Create your first study group or join one from the matching page to get started.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/create-group"
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all"
              >
                Create Group
              </Link>
              <Link
                to="/matching"
                className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors"
              >
                Find Matches
              </Link>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        {groups.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
              <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">
                {groups.reduce((total, group) => total + group.members.length, 0)}
              </div>
              <div className="text-gray-400">Total Members</div>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
              <Calendar className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">
                {groups.reduce((total, group) => total + group.schedule.length, 0)}
              </div>
              <div className="text-gray-400">Weekly Sessions</div>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
              <BookOpen className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">
                {new Set(groups.map(group => group.class)).size}
              </div>
              <div className="text-gray-400">Classes Covered</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StudyGroups
