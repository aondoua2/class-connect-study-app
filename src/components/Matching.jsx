import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star, Users, Clock, Mail, MessageCircle, Trophy, Target, Calendar, CheckCircle, XCircle } from 'lucide-react'

const Matching = ({ user }) => {
  const [matches, setMatches] = useState({
    bestMatches: [],
    possibleMatches: []
  })
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMatch, setSelectedMatch] = useState(null)

  // Mock data - in a real app, this would come from an API
  const mockMatches = {
    bestMatches: [
      {
        id: '1',
        name: 'Sarah Johnson',
        email: 'sarah.j@university.edu',
        classes: ['Biology 101', 'Chemistry 201'],
        studyGoals: ['Get a good grade', 'Test preparation'],
        targetGrade: 'A',
        averageGrade: 'B+',
        availability: ['Monday-2:00 PM', 'Wednesday-2:00 PM', 'Friday-2:00 PM'],
        matchScore: 95,
        sharedClasses: 2,
        sharedGoals: 2,
        sharedAvailability: 3
      },
      {
        id: '2',
        name: 'Mike Chen',
        email: 'mike.chen@university.edu',
        classes: ['Biology 101', 'Physics 201'],
        studyGoals: ['Better understanding', 'Social learning'],
        targetGrade: 'A-',
        averageGrade: 'A-',
        availability: ['Tuesday-3:00 PM', 'Thursday-3:00 PM'],
        matchScore: 88,
        sharedClasses: 1,
        sharedGoals: 1,
        sharedAvailability: 2
      }
    ],
    possibleMatches: [
      {
        id: '3',
        name: 'Emily Rodriguez',
        email: 'emily.r@university.edu',
        classes: ['Biology 101'],
        studyGoals: ['Get a good grade'],
        targetGrade: 'B+',
        averageGrade: 'B',
        availability: ['Monday-1:00 PM', 'Wednesday-1:00 PM'],
        matchScore: 72,
        sharedClasses: 1,
        sharedGoals: 1,
        sharedAvailability: 2
      },
      {
        id: '4',
        name: 'David Kim',
        email: 'david.kim@university.edu',
        classes: ['Chemistry 201'],
        studyGoals: ['Test preparation', 'Homework help'],
        targetGrade: 'A',
        averageGrade: 'B+',
        availability: ['Tuesday-2:00 PM', 'Thursday-2:00 PM', 'Friday-2:00 PM'],
        matchScore: 65,
        sharedClasses: 1,
        sharedGoals: 1,
        sharedAvailability: 3
      },
      {
        id: '5',
        name: 'Lisa Wang',
        email: 'lisa.wang@university.edu',
        classes: ['Biology 101', 'Math 201'],
        studyGoals: ['Social learning'],
        targetGrade: 'B',
        averageGrade: 'B+',
        availability: ['Monday-4:00 PM', 'Wednesday-4:00 PM'],
        matchScore: 58,
        sharedClasses: 1,
        sharedGoals: 0,
        sharedAvailability: 2
      }
    ]
  }

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMatches(mockMatches)
      setIsLoading(false)
    }, 1000)
  }, [])

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 80) return 'text-blue-400'
    if (score >= 70) return 'text-yellow-400'
    return 'text-orange-400'
  }

  const getMatchScoreBg = (score) => {
    if (score >= 90) return 'bg-green-500/20 border-green-500/30'
    if (score >= 80) return 'bg-blue-500/20 border-blue-500/30'
    if (score >= 70) return 'bg-yellow-500/20 border-yellow-500/30'
    return 'bg-orange-500/20 border-orange-500/30'
  }

  const MatchCard = ({ match, isBestMatch = false }) => (
    <div className={`p-6 rounded-xl border transition-all hover:scale-105 ${
      isBestMatch 
        ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/30' 
        : 'bg-white/5 border-white/10'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-700 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">
              {match.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{match.name}</h3>
            <p className="text-gray-400 text-sm">{match.email}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full border ${getMatchScoreBg(match.matchScore)}`}>
          <span className={`text-sm font-medium ${getMatchScoreColor(match.matchScore)}`}>
            {match.matchScore}% match
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">Classes</h4>
          <div className="flex flex-wrap gap-2">
            {match.classes.map((className, index) => (
              <span key={index} className="px-2 py-1 bg-white/10 rounded text-sm text-gray-300">
                {className}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">Study Goals</h4>
          <div className="flex flex-wrap gap-2">
            {match.studyGoals.map((goal, index) => (
              <span key={index} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-sm">
                {goal}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-300 mb-2">Availability</h4>
          <div className="flex flex-wrap gap-2">
            {match.availability.map((time, index) => (
              <span key={index} className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-sm">
                {time}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{match.sharedClasses}</div>
            <div className="text-xs text-gray-400">Shared Classes</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{match.sharedGoals}</div>
            <div className="text-xs text-gray-400">Shared Goals</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{match.sharedAvailability}</div>
            <div className="text-xs text-gray-400">Shared Times</div>
          </div>
        </div>
      </div>

      <div className="flex space-x-3 mt-6">
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all">
          <MessageCircle className="w-4 h-4" />
          <span>Message</span>
        </button>
        <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors">
          <Users className="w-4 h-4" />
          <span>Invite to Group</span>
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
            <p className="text-gray-400">Finding your perfect study partners...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Find Your Study Partners</h1>
          <p className="text-gray-400 text-lg">
            Connect with students who share your classes, goals, and schedule
          </p>
        </div>

        {/* Best Matches */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Star className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-semibold text-white">Best Matches</h2>
            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm">
              {matches.bestMatches.length} matches
            </span>
          </div>
          
          {matches.bestMatches.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {matches.bestMatches.map((match) => (
                <MatchCard key={match.id} match={match} isBestMatch={true} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-300 mb-2">No best matches yet</h3>
              <p className="text-gray-400">Complete your profile to find better matches</p>
              <Link
                to="/onboarding"
                className="inline-flex items-center space-x-2 mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all"
              >
                <Target className="w-4 h-4" />
                <span>Complete Profile</span>
              </Link>
            </div>
          )}
        </div>

        {/* Possible Matches */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Users className="w-6 h-6 text-blue-400" />
            <h2 className="text-2xl font-semibold text-white">Possible Matches</h2>
            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
              {matches.possibleMatches.length} matches
            </span>
          </div>
          
          {matches.possibleMatches.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {matches.possibleMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-300 mb-2">No possible matches found</h3>
              <p className="text-gray-400">Try adjusting your availability or study goals</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="text-center">
          <div className="inline-flex space-x-4">
            <Link
              to="/onboarding"
              className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors"
            >
              Update Profile
            </Link>
            <Link
              to="/create-group"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all"
            >
              Create Study Group
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Matching
