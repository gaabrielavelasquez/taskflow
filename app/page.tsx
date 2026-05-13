import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getTasks, autoMoveTasks } from './actions'
import TasksView from '@/components/TasksView'

export default async function Home() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  await autoMoveTasks()
  const tasks = await getTasks()

  const today = new Date()
  const dateStr = today.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return <TasksView initialTasks={tasks} dateStr={dateStr} />
}
