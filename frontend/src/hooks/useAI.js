import { useState } from 'react';
import { supabase } from '../utils/supabaseClient';

export const useAI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateResume = async (prompt, userData) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Calling Edge Function...');
      const { data, error } = await supabase.functions.invoke('ai-generate-resume', {
        body: { prompt, userData }
      });
      
      if (error) throw new Error(error.message);
      if (!data || !data.resume) throw new Error('No resume data received');
      
      return data.resume;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { generateResume, loading, error };
};