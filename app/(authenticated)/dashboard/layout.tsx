import { getCustomerByUserId } from "@/actions/customers"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import DashboardClientLayout from "./_components/layout-client"

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session?.user) {
    redirect("/login")
  }

  const customer = await getCustomerByUserId(session.user.id)

  // Gate dashboard access for pro members only
  // Store a message to show why they were redirected
  if (!customer || customer.membership !== "pro") {
    // Using searchParams to pass a message that can be read by client components
    redirect("/?redirect=dashboard#pricing")
  }

  const userData = {
    name: session.user.name || "User",
    email: session.user.email || "",
    avatar: session.user.image || "",
    membership: customer.membership
  }

  return (
    <DashboardClientLayout userData={userData}>
      {children}
    </DashboardClientLayout>
  )
}
