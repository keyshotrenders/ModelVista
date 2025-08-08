import { getServerSession } from 'next-auth'
import { authOptions } from './authOptions'
import { redirect } from 'next/navigation'

export async function requireAdmin() {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/login')
  }
}


