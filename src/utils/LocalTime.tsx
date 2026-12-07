"use client"
import React, { useState, useEffect } from "react"

const LocalTime = () => {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      )
    }
    update()
    const timer = setInterval(update, 1000)

    return () => clearInterval(timer)
  }, [])

  return <span>{time ? `${time} IST` : "--:-- IST"}</span>
}

export default LocalTime
