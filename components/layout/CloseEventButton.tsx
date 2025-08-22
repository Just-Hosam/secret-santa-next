"use client"

import { Button } from "@/components/ui/button"
import { LoaderCircleIcon } from "lucide-react"
import { redirect } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

interface Props {
  eventId: string
}

export default function CloseEventButton({ eventId }: Props) {
  const [loading, setLoading] = useState(false)

  const closeEvent = async () => {
    setLoading(true)

    await fetch("/api/send", {
      method: "POST",
      body: JSON.stringify({ eventId }),
    })

    toast.success("Names have been drawn and participants have been notified.")

    setLoading(false)

    redirect(`/events/${eventId}`)
  }

  // Disable functionality until email feature is back
  const tempCloseEvent = () => {
    toast.error("Can't send any emails at this time.")
  }

  return (
    // Button is set to disabled because email feature is removed for now
    <Button disabled className="w-full" onClick={tempCloseEvent}>
      {loading ? (
        <>
          <LoaderCircleIcon className="animate-spin" /> Loading
        </>
      ) : (
        "Draw"
      )}
    </Button>
  )
}
