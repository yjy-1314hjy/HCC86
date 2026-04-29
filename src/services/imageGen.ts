import { supabase } from '../supabase/client';

export async function generateImage(
  prompt: string,
  model: 'qwen-image-2.0' | 'wan2.7-image' = 'qwen-image-2.0',
  size?: string,
  options: {
    images?: string[];
    n?: number;
    watermark?: boolean;
    thinking_mode?: boolean;
    seed?: number;
    bbox_list?: number[][][];
    color_palette?: { hex: string; ratio: string }[];
  } = {}
) {
  const n = options.n ?? 1;
  const { data, error } = await supabase.functions.invoke('ai-image-gen', {
    body: { prompt, model, size, n, ...options },
  });
  if (error) throw error;
  return data;
}

export function extractImageUrl(response: any): string | null {
  return response?.output?.choices?.[0]?.message?.content?.[0]?.image ?? null;
}
