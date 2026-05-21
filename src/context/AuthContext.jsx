import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    const initializeAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        await fetchUserProfile(session.user.id);
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await fetchUserProfile(session.user.id);
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId) => {
    try {
      // In the SQL schema, user emails match auth.users, or you match by some other ID.
      // Assuming users table uses the auth.users id, but our schema uses SERIAL for users.
      // Wait, standard Supabase pattern is to map auth.uid() to a users table via UUID.
      // But the user's schema uses `id SERIAL PRIMARY KEY` for `users`.
      // We will match by email since email is unique.
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser?.email) return;

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', authUser.email)
        .single();

      if (error) {
        console.error('Error fetching user profile:', error);
        setUser(authUser); // Fallback to basic auth user
      } else {
        setUser({ ...authUser, profile: data });
        setRole(data.role); // 'citizen', 'staff', 'admin'
      }
    } catch (err) {
      console.error(err);
    }
  };

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    
    // Fetch user profile immediately after login to get the role for redirection
    const { data: profileData, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();
      
    if (profileData) {
      setUser({ ...data.user, profile: profileData });
      setRole(profileData.role);
      return profileData.role;
    }
    
    return null;
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const register = async (email, password, name, phone, userRole = 'citizen') => {
    // 1. Sign up with Supabase Auth
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });
    
    if (signUpError) throw signUpError;

    // 2. Insert into our custom users table
    // (Assuming the trigger doesn't exist, we do it manually here for now)
    if (data.user) {
      const { error: insertError } = await supabase
        .from('users')
        .insert([
          { 
            name, 
            email, 
            password_hash: 'managed_by_supabase', 
            role: userRole, 
            phone 
          }
        ]);
      if (insertError) throw insertError;
    }
    
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
