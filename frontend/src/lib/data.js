import { supabase } from './supabase'

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase belum dikonfigurasi.')
  }
  return supabase
}

function mapInvitation(row) {
  return {
    ...row.data,
    id: row.id,
    templateId: row.template_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function listInvitations() {
  const client = requireSupabase()
  const { data, error } = await client
    .from('invitations')
    .select('id,data,template_id,created_at,updated_at')
    .order('updated_at', { ascending: false })

  if (error) throw error
  return (data || []).map(mapInvitation)
}

export async function getInvitation(id) {
  const client = requireSupabase()
  const { data, error } = await client.rpc('get_public_invitation', {
    p_id: id,
  })

  if (error) throw error
  return data?.[0] ? mapInvitation(data[0]) : null
}

export async function saveInvitation(invitation) {
  const client = requireSupabase()
  const { data: { user }, error: userError } = await client.auth.getUser()
  if (userError) throw userError
  if (!user) throw new Error('Silakan login untuk menyimpan undangan.')

  const id = invitation.id || globalThis.crypto.randomUUID()
  const now = new Date().toISOString()
  const { data, error } = await client
    .from('invitations')
    .upsert({
      id,
      owner_id: user.id,
      template_id: invitation.templateId || '1',
      data: invitation,
      updated_at: now,
    }, { onConflict: 'id' })
    .select('id,data,template_id,created_at,updated_at')
    .single()

  if (error) throw error
  return mapInvitation(data)
}

export async function deleteInvitation(id) {
  const client = requireSupabase()
  const { error } = await client.from('invitations').delete().eq('id', id)
  if (error) throw error
}

export async function listRsvps(invitationId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('rsvps')
    .select('id,name,attendance,guests,message,submitted_at')
    .eq('invitation_id', invitationId)
    .order('submitted_at', { ascending: false })

  if (error) throw error
  return (data || []).map(item => ({
    id: item.id,
    name: item.name,
    attendance: item.attendance,
    guests: item.guests,
    message: item.message,
    submittedAt: item.submitted_at,
  }))
}

export async function submitRsvp(invitationId, response) {
  const client = requireSupabase()
  const { data, error } = await client.rpc('submit_rsvp', {
    p_invitation_id: invitationId,
    p_name: response.name,
    p_attendance: response.attendance,
    p_guests: response.guests,
    p_message: response.message,
  })

  if (error) throw error
  return data
}

export async function deleteRsvp(id) {
  const client = requireSupabase()
  const { error } = await client.from('rsvps').delete().eq('id', id)
  if (error) throw error
}

export async function listWishes(invitationId) {
  const client = requireSupabase()
  const { data, error } = await client.rpc('get_public_wishes', { p_invitation_id: invitationId })
  if (error) throw error
  return data || []
}
