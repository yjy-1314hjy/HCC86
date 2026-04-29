import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ADMIN_PASSWORD = Deno.env.get('ADMIN_PASSWORD') || 'your_secure_password_here';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  const corsHeaders = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    // Verify admin password
    const { password } = await req.json();
    if (password !== ADMIN_PASSWORD) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: corsHeaders,
      });
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { videoFile, thumbnailFile, title, category, duration, sortOrder } = await req.json();

    if (!videoFile || !thumbnailFile) {
      return new Response(JSON.stringify({ error: 'Missing files' }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    // Convert base64 to Uint8Array for video
    const videoBinaryString = atob(videoFile.data);
    const videoBytes = new Uint8Array(videoBinaryString.length);
    for (let i = 0; i < videoBinaryString.length; i++) {
      videoBytes[i] = videoBinaryString.charCodeAt(i);
    }

    // Convert base64 to Uint8Array for thumbnail
    const thumbBinaryString = atob(thumbnailFile.data);
    const thumbBytes = new Uint8Array(thumbBinaryString.length);
    for (let i = 0; i < thumbBinaryString.length; i++) {
      thumbBytes[i] = thumbBinaryString.charCodeAt(i);
    }

    const videoFileName = `${Date.now()}-${videoFile.name}`;
    const thumbnailFileName = `${Date.now()}-${thumbnailFile.name}`;

    // Upload video to storage
    const { data: videoData, error: videoError } = await supabaseAdmin.storage
      .from('video-files')
      .upload(`public/${videoFileName}`, videoBytes, {
        contentType: videoFile.type || 'video/mp4',
      });

    if (videoError) throw videoError;

    // Upload thumbnail to storage
    const { data: thumbData, error: thumbError } = await supabaseAdmin.storage
      .from('video-files')
      .upload(`thumbnails/${thumbnailFileName}`, thumbBytes, {
        contentType: thumbnailFile.type || 'image/jpeg',
      });

    if (thumbError) throw thumbError;

    // Get public URLs
    const { data: videoUrlData } = supabaseAdmin.storage
      .from('video-files')
      .getPublicUrl(`public/${videoFileName}`);

    const { data: thumbUrlData } = supabaseAdmin.storage
      .from('video-files')
      .getPublicUrl(`thumbnails/${thumbnailFileName}`);

    // Insert into database
    const { error: dbError } = await supabaseAdmin.from('videos').insert({
      title,
      category,
      duration,
      thumbnail: thumbUrlData.publicUrl,
      video_url: videoUrlData.publicUrl,
      sort_order: sortOrder,
    });

    if (dbError) throw dbError;

    return new Response(JSON.stringify({ 
      success: true, 
      videoUrl: videoUrlData.publicUrl,
      thumbnailUrl: thumbUrlData.publicUrl
    }), {
      headers: corsHeaders,
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: corsHeaders,
    });
  }
});
