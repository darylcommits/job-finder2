// Debug component to help fix role assignment issues
import { useAuth } from '../../contexts/AuthContext'
import { USER_ROLES } from '../../lib/supabase'

export default function RoleDebugger() {
  const { user, profile, forceRoleRefresh } = useAuth()

  const handleForceRefresh = async () => {
    await forceRoleRefresh()
  }

  const getRoleColor = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return 'text-red-600 bg-red-100'
      case USER_ROLES.EMPLOYER:
        return 'text-blue-600 bg-blue-100'
      case USER_ROLES.JOB_SEEKER:
        return 'text-green-600 bg-green-100'
      case USER_ROLES.INSTITUTION_PARTNER:
        return 'text-purple-600 bg-purple-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  if (!user) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-800">Role Debugger</h3>
        <p className="text-yellow-700">No user logged in</p>
      </div>
    )
  }

  return (
    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Role Debugger</h3>
      
      <div className="space-y-3">
        <div>
          <strong>User ID:</strong> <code className="text-sm">{user.id}</code>
        </div>
        
        <div>
          <strong>Email:</strong> {user.email}
        </div>
        
        <div>
          <strong>User Metadata Role:</strong> 
          <span className={`ml-2 px-2 py-1 rounded text-sm ${getRoleColor(user.user_metadata?.role)}`}>
            {user.user_metadata?.role || 'None'}
          </span>
        </div>
        
        <div>
          <strong>Profile Role:</strong> 
          <span className={`ml-2 px-2 py-1 rounded text-sm ${getRoleColor(profile?.role)}`}>
            {profile?.role || 'None'}
          </span>
        </div>
        
        <div>
          <strong>Profile Status:</strong> 
          <span className={`ml-2 px-2 py-1 rounded text-sm ${
            profile ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'
          }`}>
            {profile ? 'Loaded' : 'Not Loaded'}
          </span>
        </div>
        
        <div>
          <strong>Role Match:</strong> 
          <span className={`ml-2 px-2 py-1 rounded text-sm ${
            user.user_metadata?.role === profile?.role 
              ? 'text-green-600 bg-green-100' 
              : 'text-red-600 bg-red-100'
          }`}>
            {user.user_metadata?.role === profile?.role ? 'Yes' : 'No'}
          </span>
        </div>
        
        <div className="pt-3">
          <button
            onClick={handleForceRefresh}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Force Role Refresh
          </button>
        </div>
      </div>
    </div>
  )
}
