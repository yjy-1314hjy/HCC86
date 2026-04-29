import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Trash2, Lock, Unlock, X } from 'lucide-react';
import { supabase, supabaseUrl } from '../supabase/client';

interface VideoWork {
  id: number;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  video_url: string | null;
  sort_order: number;
}

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'your_secure_password_here';

const categories = ['商业片', '口播', 'Vlog', '公益短片', '其他'];

export default function VideoManager() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [videos, setVideos] = useState<VideoWork[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '其他',
    duration: '',
    videoFile: null as File | null,
    thumbnailFile: null as File | null,
  });

  useEffect(() => {
    if (isAuthenticated) {
      fetchVideos();
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
    } else {
      alert('密码错误');
    }
  };

  useEffect(() => {
    const authStatus = sessionStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const fetchVideos = async () => {
    try {
      const { data, error } = await supabase
        .from('videos')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      setVideos(data || []);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async () => {
    if (!formData.videoFile || !formData.thumbnailFile) {
      alert('请选择视频文件和缩略图');
      return;
    }

    setUploading(true);
    try {
      const videoBase64 = await handleFileToBase64(formData.videoFile);
      const thumbnailBase64 = await handleFileToBase64(formData.thumbnailFile);

      const response = await fetch(`${supabaseUrl}/functions/v1/upload-videos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: ADMIN_PASSWORD,
          videoFile: {
            data: videoBase64,
            name: formData.videoFile.name,
            type: formData.videoFile.type,
          },
          thumbnailFile: {
            data: thumbnailBase64,
            name: formData.thumbnailFile.name,
            type: formData.thumbnailFile.type,
          },
          title: formData.title,
          category: formData.category,
          duration: formData.duration,
          sortOrder: videos.length + 1,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error);

      alert('上传成功！');
      setShowUploadModal(false);
      setFormData({ title: '', category: '其他', duration: '', videoFile: null, thumbnailFile: null });
      fetchVideos();
    } catch (error: any) {
      console.error('Upload error:', error);
      alert('上传失败: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个视频吗？')) return;
    try {
      const { error } = await supabase.from('videos').delete().eq('id', id);
      if (error) throw error;
      fetchVideos();
    } catch (error) {
      console.error('Delete error:', error);
      alert('删除失败');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_authenticated');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-2xl p-8 w-full max-w-md"
        >
          <div className="text-center mb-6">
            <Lock className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gradient">管理员登录</h2>
            <p className="text-muted mt-2">请输入管理密码以访问视频管理后台</p>
          </div>
          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-3 bg-primary/50 border border-white/10 rounded-lg focus:border-accent outline-none text-center"
              placeholder="输入密码"
            />
            <button
              onClick={handleLogin}
              className="w-full py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              登录
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-bold text-gradient">视频管理</h2>
            <Unlock className="w-5 h-5 text-green-400" />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowUploadModal(true)}
              className="px-6 py-3 bg-accent text-white rounded-lg flex items-center gap-2 hover:bg-accent/90 transition-colors"
            >
              <Upload className="w-5 h-5" />
              添加视频
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-3 border border-white/20 text-gray-300 rounded-lg hover:bg-white/10 transition-colors"
            >
              退出
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className="aspect-video relative">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 px-2 py-1 bg-accent/90 rounded text-xs text-white">
                  {video.category}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{video.title}</h3>
                <p className="text-muted text-sm mb-3">{video.duration}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(video.id)}
                    className="flex-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    删除
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card rounded-2xl p-6 w-full max-w-md"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">上传新视频</h3>
                <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted mb-1">标题</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 bg-primary/50 border border-white/10 rounded-lg focus:border-accent outline-none"
                    placeholder="输入视频标题"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1">分类</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 bg-primary/50 border border-white/10 rounded-lg focus:border-accent outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1">时长</label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-2 bg-primary/50 border border-white/10 rounded-lg focus:border-accent outline-none"
                    placeholder="例如: 1:30"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1">视频文件</label>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setFormData({ ...formData, videoFile: e.target.files?.[0] || null })}
                    className="w-full px-4 py-2 bg-primary/50 border border-white/10 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-accent file:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1">缩略图</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData({ ...formData, thumbnailFile: e.target.files?.[0] || null })}
                    className="w-full px-4 py-2 bg-primary/50 border border-white/10 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-accent file:text-white"
                  />
                </div>

                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="w-full py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {uploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      上传中...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      确认上传
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
