import { getCustomerByUserId } from "@/actions/customers"
import { SelectCustomer } from "@/db/schema/customers"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { Header } from "./header"

export async function HeaderWrapper() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  let membership: SelectCustomer["membership"] | null = null

  if (session?.user) {
    const customer = await getCustomerByUserId(session.user.id)
    membership = customer?.membership ?? "free"
  }

  return <Header userMembership={membership} isSignedIn={!!session?.user} />
}
