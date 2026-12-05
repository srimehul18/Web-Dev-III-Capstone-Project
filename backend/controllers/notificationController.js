import Notification from "../models/Notification.js"

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      recipient: req.user._id
    }).sort({ createdAt: -1 }).limit(50)

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false
    })

    return res.status(200).json({
      count: notifications.length,
      unreadCount,
      notifications
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const markNotificationRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
        recipient: req.user._id
      },
      { isRead: true },
      { new: true }
    )

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" })
    }

    return res.status(200).json({
      message: "Notification marked as read",
      notification
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const markAllNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { isRead: true }
    )

    return res.status(200).json({
      message: "All notifications marked as read"
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      recipient: req.user._id
    })

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" })
    }

    return res.status(200).json({
      message: "Notification deleted successfully"
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}