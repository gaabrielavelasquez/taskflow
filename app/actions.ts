'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Area, Zone, Task } from '@/lib/types'

export async function getTasks(): Promise<Task[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data ?? []
}

export async function createTask(text: string, area: Area, zone: Zone, priority: boolean = false): Promise<Task> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data, error } = await supabase
    .from('tasks')
    .insert({ text, area, zone, priority, user_id: user!.id })
    .select()
    .single()

  if (error) throw error
  revalidatePath('/')
  return data
}

export async function updateTaskDone(id: string, done: boolean): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('tasks')
    .update({ done, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw error
  revalidatePath('/')
}

export async function updateTaskZone(id: string, zone: Zone): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('tasks')
    .update({ zone, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw error
  revalidatePath('/')
}

export async function deleteTask(id: string): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase.from('tasks').delete().eq('id', id)

  if (error) throw error
  revalidatePath('/')
}

export async function clearCompleted(): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase.from('tasks').delete().eq('done', true)

  if (error) throw error
  revalidatePath('/')
}

export async function autoMoveTasks(): Promise<void> {
  const supabase = await createClient()

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const { error } = await supabase
    .from('tasks')
    .update({ zone: 'hoy', updated_at: new Date().toISOString() })
    .eq('zone', 'manana')
    .lt('updated_at', today.toISOString())

  if (error) throw error
}

export async function updateTaskPriority(id: string, priority: boolean): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('tasks')
    .update({ priority, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw error
  revalidatePath('/')
}
