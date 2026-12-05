
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Menu,
  Bell,
  Search,
  CheckCheck,
  Trash2,
  BriefcaseBusiness,
  FileText,
  Settings,
  Clock,
  X,
  LogOut
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification
} from "../../api/notifications"

const formatTime = (date) => {
  if (!date) return ""

  const value = new Date(date)
  if (Number.isNaN(value.getTime())) return ""

  return value.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit"
  })
}

const getNotificationIcon = (type) => {
  switch (type) {
    case "application":
      return FileText
    case "status":
      return CheckCheck
    case "job":
      return BriefcaseBusiness
    default:
      return Settings
  }
}

const getNotificationPath = (notification, role) => {
  if (notification.type === "application") {
    return role === "employer" || role === "recruiter"
      ? "/employer/applicants"
      : role === "candidate"
        ? "/candidate/applications"
        : null
  }

  if (notification.type === "status" && role === "candidate") {
    return "/candidate/applications"
  }

  if (notification.type === "job" && role === "candidate") {
    return "/candidate/jobs"
  }

  return null
}

function Topbar({ onMenuClick, role }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const notificationRef = useRef(null)

  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [actionLoading, setActionLoading] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const currentRole = role || user?.role

  const roleName = {
    candidate: "Candidate workspace",
    employer: "Employer workspace",
    recruiter: "Employer workspace",
    admin: "Admin workspace"
  }

  const handleQuickSearch = (e) => {
    e.preventDefault()

    const query = searchQuery.trim()

    if (!query) return

    navigate(`/candidate/jobs?search=${encodeURIComponent(query)}`)
    setSearchQuery("")
  }

  const fetchNotifications = async () => {
    try {
      setError("")
      const data = await getNotifications()

      setNotifications(data.notifications || [])
      setUnreadCount(data.unreadCount || 0)
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load notifications"
      )
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [])

  const handleBellClick = async () => {
    const nextOpen = !isOpen
    setIsOpen(nextOpen)

    if (nextOpen) {
      await fetchNotifications()
    }
  }

  const handleMarkRead = async (notification) => {
    if (notification.isRead) return

    try {
      setActionLoading(notification._id)
      await markNotificationRead(notification._id)

      setNotifications(current =>
        current.map(item =>
          item._id === notification._id
            ? { ...item, isRead: true }
            : item
        )
      )

      setUnreadCount(count => Math.max(0, count - 1))
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update notification"
      )
    } finally {
      setActionLoading("")
    }
  }

  const handleNotificationClick = async (notification) => {
    const path = getNotificationPath(notification, currentRole)

    if (!path || actionLoading) return

    if (!notification.isRead) {
      try {
        setActionLoading(notification._id)
        await markNotificationRead(notification._id)

        setNotifications(current =>
          current.map(item =>
            item._id === notification._id
              ? { ...item, isRead: true }
              : item
          )
        )

        setUnreadCount(count => Math.max(0, count - 1))
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to update notification"
        )
        return
      } finally {
        setActionLoading("")
      }
    }

    setIsOpen(false)
    navigate(path)
  }

  const handleMarkAllRead = async () => {
    if (!unreadCount) return

    try {
      setActionLoading("all")
      await markAllNotificationsRead()

      setNotifications(current =>
        current.map(item => ({ ...item, isRead: true }))
      )

      setUnreadCount(0)
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update notifications"
      )
    } finally {
      setActionLoading("")
    }
  }

  const handleDelete = async (id) => {
    const notification = notifications.find(item => item._id === id)

    try {
      setActionLoading(id)
      await deleteNotification(id)

      setNotifications(current =>
        current.filter(item => item._id !== id)
      )

      if (notification && !notification.isRead) {
        setUnreadCount(count => Math.max(0, count - 1))
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete notification"
      )
    } finally {
      setActionLoading("")
    }
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const initials = user?.name
    ?.split(" ")
    .map(part => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U"

  return (
    <header className="h-[76px] bg-[#0B1220]/90 backdrop-blur-xl border-b border-white/[0.08] flex items-center justify-between px-5 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-400 hover:text-white"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-white text-sm font-semibold">
            {roleName[currentRole] || "Workspace"}
          </h2>
          <p className="text-gray-500 text-xs mt-1 hidden sm:block">
            Welcome back! Here's your overview.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <form
          onSubmit={handleQuickSearch}
          className="hidden md:flex items-center gap-2 bg-[#111C30] border border-white/[0.08] rounded-lg px-3 py-2 focus-within:border-blue-500/50 transition-all"
        >
          <button
            type="submit"
            aria-label="Search jobs"
            className="text-gray-500 hover:text-blue-400 transition"
          >
            <Search size={15} />
          </button>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Quick search..."
            aria-label="Search jobs by title, company or skill"
            className="w-28 bg-transparent text-xs text-white outline-none placeholder:text-gray-500 focus:w-40 transition-all"
          />
        </form>

        <div className="relative" ref={notificationRef}>
          <button
            onClick={handleBellClick}
            className="relative p-2 text-gray-400 hover:text-white transition"
            aria-label="Notifications"
            aria-expanded={isOpen}
          >
            <Bell size={19} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-blue-500 text-white text-[9px] font-bold flex items-center justify-center border border-[#0B1220]">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {isOpen && (
            <div className="absolute right-0 top-12 w-[min(390px,calc(100vw-24px))] bg-[#111C30] border border-white/[0.1] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-4 border-b border-white/[0.08]">
                <div>
                  <h3 className="text-white text-sm font-semibold">
                    Notifications
                  </h3>
                  <p className="text-gray-500 text-xs mt-1">
                    {unreadCount > 0
                      ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`
                      : "You're all caught up"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      disabled={actionLoading === "all"}
                      className="text-blue-400 hover:text-blue-300 text-xs font-medium disabled:opacity-50"
                    >
                      Mark all read
                    </button>
                  )}

                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-500 hover:text-white p-1"
                    aria-label="Close notifications"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {error && (
                <div className="px-4 py-3 text-xs text-red-400 bg-red-500/5 border-b border-white/[0.06] flex items-center justify-between gap-3">
                  <span>{error}</span>
                  <button
                    onClick={fetchNotifications}
                    className="text-blue-400 hover:text-blue-300 shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              <div className="max-h-[390px] overflow-y-auto">
                {isLoading ? (
                  <div className="py-10 text-center text-gray-500 text-sm">
                    Loading notifications...
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="py-12 px-5 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-[#1B2A42] flex items-center justify-center mb-3">
                      <Bell size={21} className="text-gray-500" />
                    </div>
                    <p className="text-white text-sm font-medium">
                      No notifications yet
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                      Updates about your applications will appear here.
                    </p>
                  </div>
                ) : (
                  notifications.map(notification => {
                    const Icon = getNotificationIcon(notification.type)
                    const path = getNotificationPath(notification, currentRole)
                    const isClickable = Boolean(path)

                    return (
                      <div
                        key={notification._id}
                        role={isClickable ? "button" : undefined}
                        tabIndex={isClickable ? 0 : undefined}
                        onClick={() => handleNotificationClick(notification)}
                        onKeyDown={e => {
                          if (
                            isClickable &&
                            (e.key === "Enter" || e.key === " ")
                          ) {
                            e.preventDefault()
                            handleNotificationClick(notification)
                          }
                        }}
                        className={`px-4 py-4 border-b border-white/[0.06] transition ${
                          notification.isRead
                            ? "bg-transparent"
                            : "bg-blue-500/[0.06]"
                        } ${
                          isClickable
                            ? "cursor-pointer hover:bg-white/[0.05] focus:outline-none focus:bg-white/[0.05]"
                            : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center ${
                              notification.isRead
                                ? "bg-[#1B2A42] text-gray-400"
                                : "bg-blue-500/15 text-blue-400"
                            }`}
                          >
                            <Icon size={17} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-white text-xs font-semibold leading-5">
                                {notification.title}
                              </p>

                              {!notification.isRead && (
                                <span className="w-2 h-2 rounded-full bg-blue-400 mt-1 shrink-0" />
                              )}
                            </div>

                            <p className="text-gray-400 text-xs leading-5 mt-1">
                              {notification.message}
                            </p>

                            <div className="flex items-center justify-between mt-3">
                              <span className="text-gray-600 text-[10px] flex items-center gap-1">
                                <Clock size={11} />
                                {formatTime(notification.createdAt)}
                              </span>

                              <div className="flex items-center gap-3">
                                {!notification.isRead && (
                                  <button
                                    onClick={e => {
                                      e.stopPropagation()
                                      handleMarkRead(notification)
                                    }}
                                    disabled={actionLoading === notification._id}
                                    className="text-blue-400 hover:text-blue-300 text-[10px] font-medium disabled:opacity-50"
                                  >
                                    Mark read
                                  </button>
                                )}

                                <button
                                  onClick={e => {
                                    e.stopPropagation()
                                    handleDelete(notification._id)
                                  }}
                                  disabled={actionLoading === notification._id}
                                  className="text-gray-600 hover:text-red-400 transition disabled:opacity-50"
                                  aria-label="Delete notification"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>

              <div className="px-4 py-3 bg-[#0D1728] text-center">
                <button
                  onClick={fetchNotifications}
                  className="text-blue-400 hover:text-blue-300 text-xs font-medium"
                >
                  Refresh notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pl-3 border-l border-white/10">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">
            {initials}
          </div>

          <div className="hidden sm:block">
            <p className="text-white text-xs font-semibold">
              {user?.name || "User"}
            </p>
            <p className="text-gray-500 text-[10px]">
              {currentRole === "admin"
                ? "Administrator"
                : currentRole === "employer" || currentRole === "recruiter"
                  ? "Employer"
                  : "Candidate"}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="text-gray-500 hover:text-white ml-2 transition"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Topbar