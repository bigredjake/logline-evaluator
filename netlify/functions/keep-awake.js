const { createClient } = require('@supabase/supabase-js');

exports.handler = async () => {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
  );
  for (let i = 0; i < 3; i++) {
    const { error } = await supabase.from('user_profiles').select('id').limit(1);
    if (error) {
      console.log('keep-awake failed:', error.message);
      return { statusCode: 500 };
    }
  }
  return { statusCode: 200 };
};
