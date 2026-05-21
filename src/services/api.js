import { supabase } from '../lib/supabase';

// Helper to handle standard API responses
const handleResponse = (data, error) => {
  if (error) {
    console.error('API Error:', error);
    throw error;
  }
  return data;
};

export const api = {
  // ----- REQUESTS -----
  
  // Fetch all requests (for Admin)
  getAllRequests: async () => {
    const { data, error } = await supabase
      .from('requests')
      .select(`
        *,
        categories (name, department_id),
        users!requests_citizen_id_fkey (name, email),
        staff:users!requests_assigned_staff_id_fkey (name)
      `)
      .order('created_at', { ascending: false });
      
    return handleResponse(data, error);
  },

  // Fetch requests for a specific citizen
  getCitizenRequests: async (citizenId) => {
    const { data, error } = await supabase
      .from('requests')
      .select(`*, categories(name)`)
      .eq('citizen_id', citizenId)
      .order('created_at', { ascending: false });
      
    return handleResponse(data, error);
  },

  // Fetch requests assigned to specific staff (or their department)
  getStaffRequests: async (staffId) => {
    // Basic implementation: if you have department routing, you'd filter by department
    // For now, let's just fetch all or fetch explicitly assigned ones
    const { data, error } = await supabase
      .from('requests')
      .select(`*, categories(name)`)
      // .eq('assigned_staff_id', staffId) // uncomment to strictly enforce assignment
      .order('created_at', { ascending: false });
      
    return handleResponse(data, error);
  },

  // Create a new request (Citizen)
  createRequest: async (payload) => {
    // Generate a random reference ID for now
    const referenceId = `REQ-${new Date().getFullYear()}-${Math.floor(Math.random() * 900) + 100}`;
    
    const { data, error } = await supabase
      .from('requests')
      .insert([{
        ...payload,
        reference_id: referenceId
      }])
      .select()
      .single();
      
    return handleResponse(data, error);
  },

  // Update request status (Staff/Admin)
  updateRequestStatus: async (requestId, newStatus, userId, note = '') => {
    // 1. Update the request
    const { data: request, error: updateError } = await supabase
      .from('requests')
      .update({ status: newStatus })
      .eq('id', requestId)
      .select()
      .single();
      
    if (updateError) throw updateError;

    // 2. Log in request_updates
    if (note || newStatus) {
      await supabase
        .from('request_updates')
        .insert([{
          request_id: requestId,
          updated_by: userId,
          new_status: newStatus,
          note: note
        }]);
    }

    return request;
  },

  // ----- DEPARTMENTS & CATEGORIES -----
  getCategories: async () => {
    const { data, error } = await supabase.from('categories').select('*');
    return handleResponse(data, error);
  },
  
  getDepartments: async () => {
    const { data, error } = await supabase.from('departments').select('*');
    return handleResponse(data, error);
  },
};
