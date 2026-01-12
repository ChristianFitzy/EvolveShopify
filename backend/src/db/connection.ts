import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

// Validate required environment variables
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing required Supabase environment variables: SUPABASE_URL and SUPABASE_SERVICE_KEY');
}

// Create Supabase client with service role key for backend operations
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Helper function for executing raw SQL queries when needed
export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    // Convert parameterized queries ($1, $2, etc.) to Supabase RPC format if needed
    // For now, this is a compatibility layer for complex queries
    const { data, error } = await supabase.rpc('exec_sql', {
      query_text: text,
      query_params: params || []
    });

    const duration = Date.now() - start;

    if (error) {
      console.error('Query error', { text, error });
      throw error;
    }

    console.log('Executed query', { text, duration, rows: data?.length || 0 });

    // Return in pg-compatible format
    return {
      rows: data || [],
      rowCount: data?.length || 0
    };
  } catch (error) {
    console.error('Query error', { text, error });
    throw error;
  }
}

// Export supabase as default for convenience
export default supabase;
