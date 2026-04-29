import { generateImage, extractImageUrl } from '../services/imageGen';

export async function generateVideoThumbnail(title: string): Promise<string | null> {
  try {
    const prompt = `Minimalist professional video thumbnail for '${title}'. Clean typography, dark elegant background with subtle autumn leaf motif, high-end portfolio style, no clutter.`;
    
    const response = await generateImage(prompt, 'qwen-image-2.0', '1024*1024', { n: 1 });
    const url = extractImageUrl(response);
    
    return url;
  } catch (error) {
    console.error('Failed to generate thumbnail:', error);
    return null;
  }
}
