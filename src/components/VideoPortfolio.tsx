import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clock } from 'lucide-react';
import { supabase } from '../supabase/client';

interface VideoWork {
  id: number;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  video_url: string | null;
  is_uploaded: boolean | null;
}

const categories = ['全部', '商业片', '口播', 'Vlog', '公益短片', '其他'];

export default function VideoPortfolio() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [videoWorks, setVideoWorks] = useState<VideoWork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const { data, error } = await supabase
        .from('videos')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setVideoWorks(data || []);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredWorks = activeCategory === '全部'
    ? videoWorks
    : videoWorks.filter(work => work.category === activeCategory);

  const handleVideoClick = (work: VideoWork) => {
    if (work.video_url) {
      setPlayingVideo(work.video_url);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-20 px-4 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            <span className="text-gradient">视频作品集</span>
          </h2>
          <p className="text-muted text-lg">AI辅助剪辑，展现专业实力</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent text-white'
                  : 'bg-primary/50 text-gray-300 hover:bg-primary hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* 视频播放模态框 */}
        <AnimatePresence>
          {playingVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
              onClick={() => setPlayingVideo(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative w-full max-w-4xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setPlayingVideo(null)}
                  className="absolute -top-12 right-0 text-white hover:text-accent transition-colors"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                {playingVideo.startsWith('./assets/') ? (
                  <video
                    controls
                    autoPlay
                    className="w-full rounded-xl"
                    style={{ maxHeight: '80vh' }}
                    onError={(e) => {
                      console.error('Video playback error:', e);
                      alert('视频播放失败，请稍后重试');
                    }}
                  >
                    <source src={playingVideo} type="video/mp4" />
                    <p className="text-white text-center p-4">您的浏览器不支持视频播放</p>
                  </video>
                ) : (
                  <video
                    src={playingVideo}
                    controls
                    autoPlay
                    className="w-full rounded-xl"
                    style={{ maxHeight: '80vh' }}
                    onError={(e) => {
                      console.error('Video playback error:', e);
                      alert('视频播放失败，请稍后重试');
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence>
            {filteredWorks.map((work) => (
              <motion.div
                key={work.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-xl overflow-hidden cursor-pointer"
                onClick={() => handleVideoClick(work)}
              >
                <div className="aspect-video relative bg-gray-800">
                  <img
                    src={work.thumbnail}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.div
                      className="w-16 h-16 rounded-full bg-accent/90 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Play className="w-8 h-8 text-white fill-white" />
                    </motion.div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                    <h3 className="text-white font-semibold text-lg mb-2">{work.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {work.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-3 left-3 px-3 py-1 bg-accent/90 rounded-full text-xs text-white font-medium">
                  {work.category}
                </div>
                {work.video_url && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-green-500/90 rounded-full text-xs text-white font-medium">
                    可播放
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
