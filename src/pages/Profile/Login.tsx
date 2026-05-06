import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../hooks/redux"
import { login, clearError } from "../../store/slices/authSlice"
import { useAuth } from "../../contexts/AuthContext"
import { FONTS } from "../../uiconstants/constants"
import toast from "react-hot-toast"
import { 
  Library, 
  ShieldCheck, 
  BarChart3, 
  Users, 
  Settings, 
  User, 
  Lock, 
  Eye, 
  EyeOff 
} from "lucide-react";
import { fetchLibraryInfo } from "../../store/slices/contactSlice"

const Login = () => {
  
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isLoading, error } = useAppSelector((state) => state.auth)
  const { libraryInfo } = useAppSelector((state) => state.contact)
  const { login: authLogin, isAuthenticated } = useAuth()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    dispatch(fetchLibraryInfo());
    if (isAuthenticated) {
      navigate("/")
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    dispatch(clearError())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleLogin = async () => {
    if (!email || !password) {
      return
    }
    
    const result = await dispatch(login({ email, password }))
    
    if (login.fulfilled.match(result)) {
      toast.success("Login successful!")
      authLogin(result.payload.token)
    } else {
      toast.error(result.payload as string || "Login failed!")
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
    
      <div className="lg:w-1/2 w-full bg-linear-to-b from-purple-600 to-purple-800 text-white px-8 py-6">
      
        <div className="flex items-center gap-3 mb-10">
          <Library className="w-10 h-10" />
          <div>
            <h1 style={{ ...FONTS.header }}>{libraryInfo?.libraryName || "City Library"}</h1>
            <p style={{ ...FONTS.signin.normaltext }}>Management System</p>
          </div>
        </div>
        <h1 style={{ ...FONTS.signin.header }} className="mb-2">
          Admin Dashboard Access
        </h1>
        <p style={{ ...FONTS.signin.para }} className="mb-8">
          Complete system control and oversight
        </p>
        <div className="space-y-6">
          {[ 
            { icon: ShieldCheck, title: "Full System Access", text: "Complete administrative control over all library operations" },
            { icon: BarChart3, title: "Analytics & Reports", text: "Comprehensive insights and detailed reporting" },
            { icon: Users, title: "User Management", text: "Manage members, staff and system roles" },
            { icon: Settings, title: "System Configuration", text: "Configure and customize system settings" }
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              <item.icon className="w-6 h-6 mt-1" />
              <div>
                <h3 style={{ ...FONTS.signin.header2 }}>{item.title}</h3>
                <p style={{ ...FONTS.signin.para2 }}>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:w-1/2 w-full flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-6 text-purple-600" />
            </div>
          </div>

          <h1 style={{ ...FONTS.header }} className="text-center mb-2">
            Administrator Login
          </h1>
          <p className="text-cente mb-6" style={{...FONTS.model.subheader}}>
            Enter your credentials to access the admin dashboard
          </p>
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <div className="mb-4">
            <label className="block mb-1 text-[#364153]" style={{...FONTS.cards}} >Administrator Email</label>
            <div className="flex items-center border rounded-xl px-3 py-2 border-gray-200">
              <User className="w-4 mr-2 text-gray-400" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div className="mb-6">
            <label className="block mb-1"style={{...FONTS.cards}}>Password</label>
            <div className="flex items-center border rounded-xl px-3 py-2 border-gray-200">
              <Lock className="w-4 mr-2 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)} />
              {showPassword ? (
                <EyeOff className="w-4 ml-2 cursor-pointer text-gray-400" onClick={() => setShowPassword(false)} />
              ) : (
                <Eye className="w-4 ml-2 cursor-pointer text-gray-400" onClick={() => setShowPassword(true)} />
              )}
            </div>
          </div>
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-purple-600 hover:bg-purple-700 cursor-pointer text-white py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ ...FONTS.model.subheader }}
          >
            {isLoading ? "Signing In..." : "Sign In as Administrator"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
