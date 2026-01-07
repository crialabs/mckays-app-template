"use client"

import { createCheckoutUrl } from "@/actions/stripe"
import { authClient } from "@/lib/auth-client"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export function CheckoutRedirect() {
  const { data: session } = authClient.useSession()
  const [hasChecked, setHasChecked] = useState(false)

  useEffect(() => {
    const handlePendingCheckout = async () => {
      // Only run once per mount and if signed in
      if (!session?.user || hasChecked) return

      setHasChecked(true)

      const pendingCheckout = sessionStorage.getItem("pendingCheckout")
      if (!pendingCheckout) return

      // Clear the pending checkout immediately to prevent loops
      sessionStorage.removeItem("pendingCheckout")

      try {
        const result = await createCheckoutUrl(pendingCheckout)

        if (result.error) {
          toast.error(result.error)
          return
        }

        if (result.url) {
          // Redirect to Stripe checkout
          window.location.href = result.url
        }
      } catch (error) {
        console.error("Checkout redirect error:", error)
        toast.error("Failed to redirect to checkout")
      }
    }

    handlePendingCheckout()
  }, [session, hasChecked])

  return null
}
