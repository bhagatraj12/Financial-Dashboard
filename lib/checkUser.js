import { currentUser } from "@clerk/nextjs/server"
import { ensureConnection } from "./prisma"
import { LayoutIcon } from "lucide-react"

export const checkUser = async () => {
  try {
    const user = await currentUser()
    if (!user) return null

    // Ensure Prisma connection
    const prisma = await ensureConnection()

    // Verify user exists or create new
    const existingUser = await prisma.user.findUnique({
      where: { clerkUserId: user.id }
    })

    if (existingUser) return existingUser

    return await prisma.user.create({
      data: {
        clerkUserId: user.id,
        name: `${user.firstName} ${user.lastName}`.trim(),
        imageUrl: user.imageUrl,
        email: user.emailAddresses[0].emailAddress
      }
    })

  } catch (error) {
    console.error('User check failed:', error)
    return null
  }
}




