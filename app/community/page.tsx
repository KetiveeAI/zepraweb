"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from 'next/link';
import { useClickAway } from 'react-use';
import { MessageSquarePlus, MessageCircle, Heart, Send, Activity, Smile, Github, Twitter, Users, Loader2, LogIn, Search, Trash2, Edit2, Image as ImageIcon, Link2 } from "lucide-react";
import EmojiPicker, { EmojiClickData, Theme } from 'emoji-picker-react';
import { useDebounce } from 'react-use';
import { showAlert } from '@/components/ui/Alert';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: string;
}

interface Discussion {
  id: string;
  author: string;
  author_likes?: number;
  author_role?: string;
  author_email?: string;
  author_avatar?: string;
  title: string;
  content: string;
  category: 'Question' | 'Discussion' | 'Showcase' | 'Announcement';
  timestamp: string;
  updated_at?: string;
  replies: number;
  likes: number;
}

interface Reply {
  id: string;
  author: string;
  author_likes?: number;
  author_role?: string;
  author_email?: string;
  author_avatar?: string;
  content: string;
  timestamp: string;
  updated_at?: string;
  likes: number;
}

const CATEGORIES: { id: Discussion['category'] | 'All', label: string, color: string }[] = [
  { id: 'All', label: 'All', color: 'bg-zinc-800' },
  { id: 'Discussion', label: 'Discussions', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' },
  { id: 'Question', label: 'Q&A', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  { id: 'Showcase', label: 'Showcase', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  { id: 'Announcement', label: 'Announcements', color: 'bg-rose-500/20 text-rose-400 border-rose-500/30' }
];

const getBadgeStyles = (likes: number) => {
  if (likes >= 100) return { border: 'border-cyan-400', bg: 'from-cyan-400 to-blue-500', name: 'Diamond' };
  if (likes >= 50) return { border: 'border-yellow-400', bg: 'from-yellow-400 to-amber-500', name: 'Gold' };
  if (likes >= 20) return { border: 'border-slate-300', bg: 'from-slate-300 to-slate-400', name: 'Silver' };
  if (likes >= 5) return { border: 'border-orange-500', bg: 'from-amber-600 to-orange-700', name: 'Bronze' };
  return { border: 'border-white/10', bg: 'from-zinc-800 to-zinc-900', name: 'Member' };
};

export default function CommunityPage() {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'Discussion' as Discussion['category'] });
  
  const [user, setUser] = useState<User | null>(null);
  
  const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(null);
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [editPostForm, setEditPostForm] = useState({ title: '', content: '', category: 'Discussion' as Discussion['category'] });

  const [replies, setReplies] = useState<Reply[]>([]);
  const [newReply, setNewReply] = useState('');
  const [editingReplyId, setEditingReplyId] = useState<string | null>(null);
  const [editReplyContent, setEditReplyContent] = useState('');

  const [likedDiscussions, setLikedDiscussions] = useState<Set<string>>(new Set());
  const [likedReplies, setLikedReplies] = useState<Set<string>>(new Set());

  const [showEmojiPickerPost, setShowEmojiPickerPost] = useState(false);
  const [showEmojiPickerReply, setShowEmojiPickerReply] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState<'post'|'reply'|false>(false);
  const [linkModalText, setLinkModalText] = useState('');
  const [linkModalUrl, setLinkModalUrl] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  
  // Refs for tracking cursor position to insert emojis textually
  const postTextareaRef = useRef<HTMLTextAreaElement>(null);
  const replyTextareaRef = useRef<HTMLTextAreaElement>(null);
  const linkModalRef = useRef<HTMLDivElement>(null);
  
  // Refs for clickAway
  const postEmojiPickerRef = useRef<HTMLDivElement>(null);
  const replyEmojiPickerRef = useRef<HTMLDivElement>(null);

  useClickAway(postEmojiPickerRef, () => {
    setShowEmojiPickerPost(false);
  });

  useClickAway(replyEmojiPickerRef, () => {
    setShowEmojiPickerReply(false);
  });

  useClickAway(linkModalRef, () => {
    setShowLinkModal(false);
  });

  useEffect(() => {
    fetchDiscussions();
    checkSession();
    
    const savedLikes = localStorage.getItem('zepra-liked-discussions');
    if (savedLikes) {
      try {
        setLikedDiscussions(new Set(JSON.parse(savedLikes)));
      } catch (e) {
        console.error('Failed to parse liked discussions', e);
      }
    }
    
    const savedReplyLikes = localStorage.getItem('zepra-liked-replies');
    if (savedReplyLikes) {
      try {
        setLikedReplies(new Set(JSON.parse(savedReplyLikes)));
      } catch (e) {
        console.error('Failed to parse liked replies', e);
      }
    }
  }, []); // Close the initial mount hook

  useDebounce(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchDiscussions();
  }, 300, [searchQuery]);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      }
    } catch (err) {
      console.error('Failed to check session', err);
    }
  };

  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/community?q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      if (data.success) {
        setDiscussions(data.discussions);
      }
    } catch (error) {
      console.error("Failed to fetch discussions", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDiscussion = async (id: string) => {
    if (!confirm('Are you sure you want to delete this discussion?')) return;
    try {
      const res = await fetch(`/api/community/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setDiscussions(prev => prev.filter(d => d.id !== id));
        setSelectedDiscussion(null);
      } else {
        const data = await res.json();
        showAlert(data.error || 'Failed to delete discussion', 'error');
      }
    } catch (err) {
      console.error('Delete error:', err);
      showAlert('An unexpected error occurred', 'error');
    }
  };

  const handleLikeReply = async (replyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      handleLoginRedirect();
      return;
    }
    
    const isLiked = likedReplies.has(replyId);
    const action = isLiked ? 'unlike' : 'like';

    setLikedReplies(prev => {
      const next = new Set(prev);
      if (isLiked) next.delete(replyId);
      else next.add(replyId);
      localStorage.setItem('zepra-liked-replies', JSON.stringify([...next]));
      return next;
    });
    
    setReplies(prev => prev.map(r => {
      if (r.id === replyId) {
        return { ...r, likes: Math.max(0, Number(r.likes || 0) + (isLiked ? -1 : 1)) };
      }
      return r;
    }));

    try {
      await fetch(`/api/community/reply/${replyId}/like`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      });
    } catch (error) {
      console.error('Like reply error:', error);
    }
  };

  const handleMention = (username: string) => {
    if (!user) {
      handleLoginRedirect();
      return;
    }
    setNewReply(prev => prev ? `${prev} @${username} ` : `@${username} `);
    replyTextareaRef.current?.focus();
  };

  const renderContentWithTags = (text: string) => {
    // Regex matches markdown image ![alt](url) OR markdown link [text](url) OR #tags OR @mentions
    const globalRegex = /(!\[.*?\]\(.*?\)|\[.*?\]\(.*?\)|#[a-zA-Z0-9_]+|@[a-zA-Z0-9_]+)/g;
    
    const parts = text.split(globalRegex);
    
    return parts.map((part, i) => {
      if (!part) return null;
      
      const imgMatch = part.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (imgMatch) {
         return <img key={i} src={imgMatch[2]} alt={imgMatch[1]} className="max-w-[400px] max-h-[400px] object-scale-down rounded-xl my-3 border border-white/10" />;
      }
      
      const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
         return <a key={i} href={linkMatch[2]} target="_blank" rel="noreferrer" className="text-blue-400 font-medium hover:underline">{linkMatch[1]}</a>;
      }
      
      if (part.match(/^(#[a-zA-Z0-9_]+)$/)) {
        return <span key={i} className="text-blue-400 font-medium hover:underline cursor-pointer">{part}</span>;
      }
      if (part.match(/^(@[a-zA-Z0-9_]+)$/)) {
        return <span key={i} className="text-purple-400 font-medium">{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const handleLoginRedirect = () => {
    const authUrl = process.env.NEXT_PUBLIC_AUTH_URL || 'http://localhost:7951/login';
    const redirectParams = typeof window !== 'undefined' ? `?redirect_uri=${encodeURIComponent(window.location.href)}` : '';
    window.location.href = `${authUrl}${redirectParams}`;
  };

  const handleGuestInteraction = (e: React.MouseEvent | React.FocusEvent) => {
    if (!user) {
      e.preventDefault();
      handleLoginRedirect();
    }
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim() || !user) return;

    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newPost, author: user.name }),
      });
      const data = await res.json();
      if (data.success) {
        setDiscussions([data.discussion, ...discussions]);
        setNewPost({ title: '', content: '', category: 'Discussion' });
        setShowNewPostForm(false);
        setShowEmojiPickerPost(false);
      }
    } catch (error) {
      console.error("Failed to post discussion", error);
    }
  };

  const handleEditDiscussion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDiscussion || !editPostForm.title.trim() || !editPostForm.content.trim()) return;

    try {
      const res = await fetch(`/api/community/${selectedDiscussion.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editPostForm)
      });
      const data = await res.json();
      
      if (res.ok) {
        setSelectedDiscussion(prev => prev ? { ...prev, title: editPostForm.title, content: editPostForm.content, category: editPostForm.category } : null);
        setDiscussions(prev => prev.map(d => d.id === selectedDiscussion.id ? { ...d, title: editPostForm.title, content: editPostForm.content, category: editPostForm.category } : d));
        setIsEditingPost(false);
      } else {
        showAlert(data.error || 'Failed to edit discussion', 'error');
      }
    } catch (err) {
      console.error('Edit discussion error:', err);
      showAlert('An unexpected error occurred', 'error');
    }
  };

  const loadReplies = async (discussion: Discussion) => {
    setSelectedDiscussion(discussion);
    try {
      const res = await fetch(`/api/community/${discussion.id}/reply`);
      const data = await res.json();
      if (data.success) {
        setReplies(data.replies);
      } else {
        setReplies([]);
      }
    } catch (error) {
      console.error("Failed to load replies from backend", error);
      setReplies([]);
    }
  };

  const handleSubmitReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReply.trim() || !user || !selectedDiscussion) return;

    try {
      const res = await fetch(`/api/community/${selectedDiscussion.id}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author: user.name, content: newReply }),
      });
      const data = await res.json();
      if (data.success) {
        setReplies([...replies, data.reply]);
        setNewReply('');
        setShowEmojiPickerReply(false);
        setDiscussions(discussions.map(d => 
          d.id === selectedDiscussion.id ? { ...d, replies: Number(d.replies || 0) + 1 } : d
        ));
      }
    } catch (error) {
      console.error("Failed to post reply", error);
    }
  };

  const handleDeleteReply = async (replyId: string) => {
    if (!selectedDiscussion) return;
    if (!confirm('Are you sure you want to delete this reply?')) return;
    try {
      const res = await fetch(`/api/community/${selectedDiscussion.id}/reply/${replyId}`, { method: 'DELETE' });
      if (res.ok) {
        setReplies(prev => prev.filter(r => r.id !== replyId));
        setDiscussions(discussions.map(d => 
          d.id === selectedDiscussion.id ? { ...d, replies: Math.max(0, Number(d.replies || 0) - 1) } : d
        ));
      } else {
        const data = await res.json();
        showAlert(data.error || 'Failed to delete reply', 'error');
      }
    } catch (err) {
      console.error('Delete reply error:', err);
      showAlert('An unexpected error occurred', 'error');
    }
  };

  const handleEditReplySubmit = async (replyId: string) => {
    if (!selectedDiscussion || !editReplyContent.trim()) return;
    try {
      const res = await fetch(`/api/community/${selectedDiscussion.id}/reply/${replyId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: editReplyContent })
      });
      const data = await res.json();
      
      if (res.ok) {
        setReplies(prev => prev.map(r => r.id === replyId ? { ...r, content: editReplyContent } : r));
        setEditingReplyId(null);
      } else {
        showAlert(data.error || 'Failed to edit reply', 'error');
      }
    } catch (err) {
      console.error('Edit reply error:', err);
      showAlert('An unexpected error occurred', 'error');
    }
  };

  const handleLike = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    const isLiked = likedDiscussions.has(id);
    const action = isLiked ? 'unlike' : 'like';

    // Optimistic UI update
    setDiscussions(discussions.map(d => 
      d.id === id ? { ...d, likes: Math.max(0, Number(d.likes || 0) + (isLiked ? -1 : 1)) } : d
    ));

    const newLikedDiscussions = new Set(likedDiscussions);
    if (isLiked) {
      newLikedDiscussions.delete(id);
    } else {
      newLikedDiscussions.add(id);
    }
    setLikedDiscussions(newLikedDiscussions);
    localStorage.setItem('zepra-liked-discussions', JSON.stringify(Array.from(newLikedDiscussions)));

    try {
      const res = await fetch(`/api/community/${id}/like`, { 
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      });
      // If failed, we would revert optimistic update here in a real production app
      if (!res.ok) {
        console.error("Failed to sync like with server");
      }
    } catch (error) {
      console.error("Failed to like", error);
    }
  };

  const getCategoryTheme = (cat: string) => {
    const found = CATEGORIES.find(c => c.id === cat);
    return found ? found.color : 'bg-zinc-500/20 text-zinc-300';
  };

  const timeAgo = (dateStr: string) => {
    const diff = new Date().getTime() - new Date(dateStr).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const filteredDiscussions = selectedCategory === 'All' 
    ? discussions 
    : discussions.filter(d => d.category === selectedCategory);

  const onEmojiClickPost = (emojiData: EmojiClickData) => {
    const ref = postTextareaRef.current;
    if (ref) {
      const start = ref.selectionStart;
      const end = ref.selectionEnd;
      const text = newPost.content;
      setNewPost({ 
         ...newPost, 
         content: text.substring(0, start) + emojiData.emoji + text.substring(end) 
      });
      setTimeout(() => {
          ref.selectionStart = ref.selectionEnd = start + emojiData.emoji.length;
          ref.focus();
      }, 0);
    } else {
      setNewPost(prev => ({ ...prev, content: prev.content + emojiData.emoji }));
    }
  };

  const onEmojiClickReply = (emojiData: EmojiClickData) => {
    const ref = replyTextareaRef.current;
    if (ref) {
      const start = ref.selectionStart;
      const end = ref.selectionEnd;
      const text = newReply;
      setNewReply(text.substring(0, start) + emojiData.emoji + text.substring(end));
      setTimeout(() => {
          ref.selectionStart = ref.selectionEnd = start + emojiData.emoji.length;
          ref.focus();
      }, 0);
    } else {
      setNewReply(prev => prev + emojiData.emoji);
    }
  };

  const insertMarkdownPost = (prefix: string, suffix: string) => {
    const ref = postTextareaRef.current;
    if (ref) {
      const start = ref.selectionStart;
      const end = ref.selectionEnd;
      const text = newPost.content;
      const selectedText = text.substring(start, end);
      setNewPost({ 
         ...newPost, 
         content: text.substring(0, start) + prefix + selectedText + suffix + text.substring(end) 
      });
      setTimeout(() => {
          ref.selectionStart = ref.selectionEnd = start + prefix.length + selectedText.length;
          ref.focus();
      }, 0);
    } else {
      setNewPost(prev => ({ ...prev, content: prev.content + prefix + suffix }));
    }
  };

  const insertMarkdownReply = (prefix: string, suffix: string) => {
    const ref = replyTextareaRef.current;
    if (ref) {
      const start = ref.selectionStart;
      const end = ref.selectionEnd;
      const text = newReply;
      const selectedText = text.substring(start, end);
      setNewReply(text.substring(0, start) + prefix + selectedText + suffix + text.substring(end));
      setTimeout(() => {
          ref.selectionStart = ref.selectionEnd = start + prefix.length + selectedText.length;
          ref.focus();
      }, 0);
    } else {
      setNewReply(prev => prev + prefix + suffix);
    }
  };

  const insertRawText = (textToInsert: string, target: 'post' | 'reply') => {
    const ref = target === 'post' ? postTextareaRef.current : replyTextareaRef.current;
    if (ref) {
      const start = ref.selectionStart;
      const end = ref.selectionEnd;
      if (target === 'post') {
        const text = newPost.content;
        setNewPost({ 
           ...newPost, 
           content: text.substring(0, start) + textToInsert + text.substring(end) 
        });
      } else {
        const text = newReply;
        setNewReply(text.substring(0, start) + textToInsert + text.substring(end));
      }
      setTimeout(() => {
          ref.selectionStart = ref.selectionEnd = start + textToInsert.length;
          ref.focus();
      }, 0);
    } else {
      if (target === 'post') setNewPost(prev => ({ ...prev, content: prev.content + textToInsert }));
      else setNewReply(prev => prev + textToInsert);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: 'post' | 'reply') => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    
    if (file.size > 5 * 1024 * 1024) {
      showAlert('Image must be below 5MB.', 'error');
      return;
    }
    setUploadingImage(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/community/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        insertRawText(`![Image](${data.url})`, target);
      } else {
        showAlert(data.error || 'Failed to upload image.', 'error');
      }
    } catch(err) {
      console.error(err);
      showAlert('Upload error.', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const openLinkModal = (target: 'post'|'reply') => {
    const ref = target === 'post' ? postTextareaRef.current : replyTextareaRef.current;
    let selectedText = '';
    if (ref) {
       const text = target === 'post' ? newPost.content : newReply;
       selectedText = text.substring(ref.selectionStart, ref.selectionEnd);
    }
    setLinkModalText(selectedText);
    setLinkModalUrl('');
    setShowLinkModal(target);
  };

  const submitLinkModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkModalUrl.trim() || !showLinkModal) return;
    const text = linkModalText.trim() || 'Link';
    insertRawText(`[${text}](${linkModalUrl})`, showLinkModal);
    setShowLinkModal(false);
  };



  return (
    <div className="min-h-screen pt-[120px] pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center bg-[#09090b] selection:bg-blue-500/30">
      
      <div className="w-full max-w-7xl relative">

        {/* Hero Section */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Zepra <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Community</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Connect with browser engineers, ask questions, share extensions, and help shape the future of native web.
          </p>
        </div>

        {/* Quick Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <a href="https://github.com/ketiveeai/zepra" target="_blank" rel="noreferrer" className="bg-[#121214] p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all group flex items-center gap-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Github className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">GitHub</h4>
              <p className="text-xs text-zinc-500">Source code & issues</p>
            </div>
          </a>

          <a href="https://github.com/ketiveeai/zepra/discussions" target="_blank" rel="noreferrer" className="bg-[#121214] p-5 rounded-2xl border border-white/5 hover:border-green-500/40 transition-all group flex items-center gap-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white group-hover:text-green-400 transition-colors">Discussions</h4>
              <p className="text-xs text-zinc-500">Long-form architecture UI</p>
            </div>
          </a>

          <a href="https://x.com/zeprabrowser" target="_blank" rel="noreferrer" className="bg-[#121214] p-5 rounded-2xl border border-white/5 hover:border-blue-400/40 transition-all group flex items-center gap-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Twitter className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">Follow @ZepraBrowser</h4>
              <p className="text-xs text-zinc-500">News & updates</p>
            </div>
          </a>
        </div>

        {/* Main Layout Block */}
        <div className="flex flex-col lg:flex-row gap-8 items-start w-full">
          
          {/* Discourse-Style Sidebar */}
          <div className="hidden lg:flex w-64 flex-col gap-8 sticky top-[120px] flex-shrink-0 animate-in fade-in slide-in-from-left-4 duration-500">
            {/* Nav */}
            <div className="space-y-1">
               <button 
                 onClick={() => { setSelectedCategory('All'); setSelectedDiscussion(null); setShowNewPostForm(false); }}
                 className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-medium transition-colors ${selectedCategory === 'All' && !selectedDiscussion && !showNewPostForm ? 'bg-white/10 text-white' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}
               >
                 <span className="flex items-center gap-2"><Activity size={18} /> Everything</span>
               </button>
            </div>

            {/* Categories */}
            <div>
               <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 px-4">Categories</h3>
               <div className="space-y-1">
                 {CATEGORIES.filter(c => c.id !== 'All').map(cat => (
                   <button
                     key={cat.id}
                     onClick={() => { setSelectedCategory(cat.id); setSelectedDiscussion(null); setShowNewPostForm(false); }}
                     className={`w-full flex items-center justify-between px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                         selectedCategory === cat.id && !selectedDiscussion && !showNewPostForm
                         ? 'bg-white/10 text-white shadow-md'
                         : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                       }`}
                   >
                     <div className="flex items-center gap-3">
                       <div className={`w-3 h-3 rounded-md border ${cat.color}`} />
                       {cat.label}
                     </div>
                   </button>
                 ))}
               </div>
            </div>
          </div>

          {/* Main Forum Area */}
          <div className="flex-1 w-full bg-[#121214] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
            
            {/* Header & Mobile Categories */}
            <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-black/40">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse" />
                <h2 className="text-xl font-bold text-white hidden sm:block">Topics</h2>
              </div>
              
              <div className="flex-1 max-w-md relative mx-4">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Search size={16} className="text-zinc-500" />
                 </div>
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search discussions..." 
                   className="w-full bg-black/40 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                 />
              </div>

              {!selectedDiscussion && (
                <button
                  onClick={() => setShowNewPostForm(!showNewPostForm)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)] flex items-center gap-2 text-sm"
                >
                  <MessageSquarePlus size={16} /> New Discussion
                </button>
              )}
            </div>



            {!selectedDiscussion && !showNewPostForm && (
              <div className="p-4 border-b border-white/5 flex lg:hidden gap-2 overflow-x-auto custom-scrollbar bg-black/20">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                        selectedCategory === cat.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                      }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}

            {/* New Post Form */}
            {showNewPostForm && !selectedDiscussion && (
              <div className="p-6 border-b border-white/5 bg-black/40 animate-in fade-in slide-in-from-top-2 duration-300">
                <form onSubmit={handleSubmitPost} className="space-y-4">
                  <div className="flex gap-4">
                    {user ? (
                      <div className="w-1/3 px-4 py-3 rounded-xl bg-black/30 border border-white/5 text-zinc-400 flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white shadow-inner">
                          {user.avatar}
                        </div>
                        <span className="truncate">{user.name}</span>
                      </div>
                    ) : (
                      <div className="w-1/3 px-4 py-3 rounded-xl bg-black/30 border border-white/5 text-zinc-500 flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-600 shadow-inner">
                          ?
                        </div>
                        <span className="truncate">Guest User</span>
                      </div>
                    )}
                    <select
                      value={newPost.category}
                      onChange={(e) => setNewPost({ ...newPost, category: e.target.value as Discussion['category'] })}
                      className="flex-1 px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white focus:border-blue-500 focus:bg-white/5 focus:outline-none transition-all cursor-pointer"
                    >
                      {CATEGORIES.filter(c => c.id !== 'All').map(c => (
                         <option key={c.id} value={c.id} className="bg-zinc-900 text-white">{c.label}</option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    placeholder="Discussion Title"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    onFocus={handleGuestInteraction}
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white font-medium placeholder-zinc-600 focus:border-blue-500 focus:bg-white/5 focus:outline-none transition-all cursor-text"
                    required
                  />
                  
                  <div className="relative">
                    <textarea
                      ref={postTextareaRef}
                      placeholder={user ? "What's on your mind? (Markdown supported)" : "Log in to start a discussion..."}
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      onFocus={handleGuestInteraction}
                      rows={4}
                      className="w-full px-4 py-3 pb-12 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-600 focus:border-blue-500 focus:bg-white/5 focus:outline-none resize-none transition-all cursor-text"
                      required
                    />
                    <div className="absolute bottom-3 left-3 flex gap-2">
                       <button 
                          type="button" 
                          onClick={() => setShowEmojiPickerPost(!showEmojiPickerPost)}
                          className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-1.5 rounded-md"
                          title="Add Emoji"
                       >
                          <Smile size={18} />
                       </button>
                       <label className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-1.5 rounded-md cursor-pointer" title="Add Image">
                          {uploadingImage ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                          <input type="file" className="hidden" accept="image/*" disabled={uploadingImage} onChange={(e) => handleImageUpload(e, 'post')} />
                       </label>
                       <button 
                          type="button" 
                          onClick={() => openLinkModal('post')}
                          className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-1.5 rounded-md"
                          title="Add Link"
                       >
                          <Link2 size={18} />
                       </button>
                    </div>
                    {showEmojiPickerPost && (
                      <div ref={postEmojiPickerRef} className="absolute top-full mt-2 left-0 z-50">
                          <EmojiPicker 
                            theme={Theme.DARK} 
                            onEmojiClick={onEmojiClickPost} 
                            lazyLoadEmojis={true}
                            style={{ width: '100%', maxWidth: '350px', backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)' }}
                          />
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowNewPostForm(false)}
                      className="text-zinc-500 hover:text-white px-4 py-2 font-medium transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!user}
                      className={`px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg ${user ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-white/5 text-zinc-500 cursor-not-allowed'}`}
                    >
                      <Send size={16} /> Post Discussion
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Dynamic Content: Thread vs List */}
            {loading ? (
               <div className="p-20 flex flex-col items-center justify-center text-zinc-500">
                 <Loader2 className="animate-spin mb-4" size={32} />
                 <p className="font-medium">Loading Community...</p>
               </div>
            ) : selectedDiscussion ? (
              /* Selected Thread View */
              <div className="p-6 md:p-8 animate-in fade-in slide-in-from-right-4 duration-300">
                <button
                  onClick={() => { setSelectedDiscussion(null); setReplies([]); }}
                  className="text-zinc-500 hover:text-white mb-6 flex items-center gap-2 font-medium transition-colors"
                 >
                  ← Back to topics
                </button>

                {/* OP */}
                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full border border-white/10 font-medium ${getCategoryTheme(selectedDiscussion.category)}`}>
                      {selectedDiscussion.category}
                    </span>
                    <span className="text-zinc-500 text-sm flex items-center gap-2">
                       {selectedDiscussion.timestamp ? new Date(selectedDiscussion.timestamp).toLocaleDateString() : 'Just now'}
                       {selectedDiscussion.updated_at && selectedDiscussion.timestamp !== selectedDiscussion.updated_at && new Date(selectedDiscussion.updated_at).getTime() > new Date(selectedDiscussion.timestamp).getTime() + 1000 && (
                          <span className="text-zinc-600 text-xs italic">(edited)</span>
                       )}
                    </span>
                  </div>

                  {isEditingPost ? (
                    <div className="bg-black/40 border border-white/5 rounded-2xl p-5 w-full mb-6">
                       <form onSubmit={handleEditDiscussion} className="space-y-4">
                         <div className="flex gap-4">
                            <select
                              value={editPostForm.category}
                              onChange={(e) => setEditPostForm({ ...editPostForm, category: e.target.value as Discussion['category'] })}
                              className="w-1/3 px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white focus:border-blue-500 focus:bg-white/5 focus:outline-none transition-all cursor-pointer"
                            >
                              {CATEGORIES.filter(c => c.id !== 'All').map(c => (
                                 <option key={c.id} value={c.id} className="bg-zinc-900 text-white">{c.label}</option>
                              ))}
                            </select>
                            <input
                              type="text"
                              value={editPostForm.title}
                              onChange={(e) => setEditPostForm({ ...editPostForm, title: e.target.value })}
                              className="flex-1 px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white font-medium focus:border-blue-500 focus:bg-white/5 focus:outline-none transition-all"
                              required
                            />
                         </div>
                         <textarea
                            value={editPostForm.content}
                            onChange={(e) => setEditPostForm({ ...editPostForm, content: e.target.value })}
                            rows={5}
                            className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-white focus:border-blue-500 focus:bg-white/5 focus:outline-none resize-none transition-all"
                            required
                         />
                         <div className="flex justify-end gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => setIsEditingPost(false)}
                              className="text-zinc-500 hover:text-white px-4 py-2 font-medium transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg"
                            >
                              Save Changes
                            </button>
                         </div>
                       </form>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-3xl font-bold text-white mb-6 leading-snug">{selectedDiscussion.title}</h3>
                      
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          {(() => {
                            const badge = getBadgeStyles(Number(selectedDiscussion.author_likes || 0));
                            return (
                            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${badge.bg} flex items-center justify-center text-lg font-bold text-white shadow-inner ring-2 ${badge.border} overflow-hidden`} title={`${badge.name} Contributor`}>
                              {selectedDiscussion.author_avatar ? (
                                <img src={selectedDiscussion.author_avatar} alt={selectedDiscussion.author} className="w-full h-full object-cover" />
                              ) : (
                                selectedDiscussion.author.charAt(0).toUpperCase()
                              )}
                            </div>
                            );
                          })()}
                        </div>
                        <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-5">
                          <p className="font-semibold text-white mb-1 flex items-center gap-2">
                             {selectedDiscussion.author}
                             {selectedDiscussion.author_role === 'admin' && (
                                <span className="text-[10px] bg-blue-600 px-2 py-0.5 rounded text-white font-bold flex items-center gap-1 shadow-md border border-blue-400/50">Admin {selectedDiscussion.author_email && `(${selectedDiscussion.author_email})`}</span>
                             )}
                          </p>
                          <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{renderContentWithTags(selectedDiscussion.content)}</p>
                          
                          <div className="mt-4 pt-4 border-t border-white/5 flex justify-end gap-3">
                             {user?.name === selectedDiscussion.author && (
                               <button 
                                 onClick={() => {
                                   setEditPostForm({
                                     title: selectedDiscussion.title,
                                     content: selectedDiscussion.content,
                                     category: selectedDiscussion.category
                                   });
                                   setIsEditingPost(true);
                                 }}
                                 className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg"
                               >
                                 <Edit2 size={16} /> Edit
                               </button>
                             )}
                             {(user?.role === 'admin' || user?.name === selectedDiscussion.author) && (
                               <button 
                                 onClick={() => handleDeleteDiscussion(selectedDiscussion.id)}
                                 className="flex items-center gap-2 text-sm font-medium text-red-500/70 hover:text-red-400 transition-colors bg-white/5 hover:bg-red-500/10 px-3 py-1.5 rounded-lg"
                               >
                                 <Trash2 size={16} /> Delete
                               </button>
                             )}
                             <button 
                               onClick={(e) => handleLike(selectedDiscussion.id, e)}
                               className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-pink-400 transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg"
                             >
                               <Heart size={16} className={likedDiscussions.has(selectedDiscussion.id) ? "fill-pink-500 text-pink-500" : ""} /> 
                               {Number(selectedDiscussion.likes || 0)} Likes
                             </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Replies */}
                <div className="pl-6 md:pl-16 border-l-2 border-white/5 space-y-6">
                  <h4 className="font-bold text-white mb-6 flex items-center gap-2">
                     <MessageCircle size={18} className="text-zinc-500" /> 
                     {replies.length} Replies
                  </h4>

                  {replies.map(reply => (
                    <div key={reply.id} className="flex gap-4 animate-in fade-in duration-500">
                      <div className="flex-shrink-0">
                        {(() => {
                           const badge = getBadgeStyles(Number(reply.author_likes || 0));
                           return (
                           <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${badge.bg} flex items-center justify-center text-sm font-bold text-white border-2 ${badge.border} mt-1 overflow-hidden`} title={`${badge.name} Contributor`}>
                             {reply.author_avatar ? (
                               <img src={reply.author_avatar} alt={reply.author} className="w-full h-full object-cover" />
                             ) : (
                               reply.author.charAt(0).toUpperCase()
                             )}
                           </div>
                           );
                        })()}
                      </div>
                      <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl rounded-tl-sm p-4 hover:border-white/10 transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold text-sm text-white flex items-center gap-2">
                             {reply.author}
                             {reply.author_role === 'admin' && (
                                <span className="text-[10px] bg-blue-600 px-2 py-0.5 rounded text-white font-bold flex items-center gap-1 shadow-md border border-blue-400/50">Admin {reply.author_email && `(${reply.author_email})`}</span>
                             )}
                          </span>
                          <span className="text-zinc-500 text-xs flex items-center gap-2">
                           {reply.timestamp ? new Date(reply.timestamp).toLocaleDateString() : 'Just now'}
                           {reply.updated_at && reply.timestamp !== reply.updated_at && new Date(reply.updated_at).getTime() > new Date(reply.timestamp).getTime() + 1000 && (
                              <span className="text-zinc-600 text-[10px] italic">(edited)</span>
                           )}
                        </span>
                      </div>  
                        {editingReplyId === reply.id ? (
                           <div className="mt-2 mb-3">
                             <textarea
                               value={editReplyContent}
                               onChange={(e) => setEditReplyContent(e.target.value)}
                               rows={3}
                               className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/20 text-white focus:border-blue-500 focus:outline-none resize-none text-sm"
                             />
                             <div className="flex justify-end gap-2 mt-2">
                               <button onClick={() => setEditingReplyId(null)} className="text-xs text-zinc-400 hover:text-white px-2 py-1">Cancel</button>
                               <button onClick={() => handleEditReplySubmit(reply.id)} className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1.5 rounded-lg font-medium">Save</button>
                             </div>
                           </div>
                        ) : (
                           <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">{renderContentWithTags(reply.content)}</p>
                        )}
                        
                        <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-end gap-4">
                           {(user?.role === 'admin' || user?.name === reply.author) && (
                              <>
                                <button 
                                  onClick={() => {
                                    setEditReplyContent(reply.content);
                                    setEditingReplyId(reply.id);
                                  }}
                                  className="text-xs font-medium text-zinc-500 hover:text-white transition-colors flex items-center gap-1"
                                >
                                   <Edit2 size={12} /> Edit
                                </button>
                                <button 
                                  onClick={() => handleDeleteReply(reply.id)}
                                  className="text-xs font-medium text-red-500/70 hover:text-red-400 transition-colors flex items-center gap-1"
                                >
                                   <Trash2 size={12} /> Delete
                                </button>
                              </>
                           )}
                           <button 
                             onClick={() => handleMention(reply.author)}
                             className="text-xs font-medium text-zinc-500 hover:text-white transition-colors flex items-center gap-1"
                           >
                              Reply
                           </button>
                           <button 
                             onClick={(e) => handleLikeReply(reply.id, e)}
                             className="text-xs font-medium flex items-center gap-1.5 transition-colors group"
                             style={{ color: likedReplies.has(reply.id) ? '#ec4899' : '#71717a' }}
                           >
                             <Heart size={14} className={likedReplies.has(reply.id) ? "fill-pink-500" : "group-hover:text-pink-400"} />
                             <span className={likedReplies.has(reply.id) ? "text-pink-500" : "group-hover:text-pink-400"}>
                               {Number(reply.likes || 0)}
                             </span>
                           </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Reply Form */}
                  <div className="mt-8 pt-6 border-t border-white/5">
                     <form onSubmit={handleSubmitReply} className="flex flex-col gap-3">
                       {user ? (
                          <div className="flex items-center gap-3 mb-2">
                             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shadow-inner">
                               {user.avatar}
                             </div>
                             <span className="text-sm font-medium text-white">Replying as {user.name}</span>
                          </div>
                       ) : (
                          <div className="flex items-center gap-3 mb-2">
                             <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-500 shadow-inner">
                               ?
                             </div>
                             <span className="text-sm font-medium text-zinc-500">Log in to join the conversation</span>
                          </div>
                       )}
                       
                       <div className="relative onClick-interceptor">
                         <div 
                           className={`absolute inset-0 z-10 ${user ? 'hidden' : 'block cursor-pointer'}`}
                           onClick={handleGuestInteraction}
                         />
                         <textarea
                           ref={replyTextareaRef}
                           placeholder={user ? "Add to the discussion..." : "Click here to log in and reply..."}
                           value={newReply}
                           onChange={(e) => setNewReply(e.target.value)}
                           rows={2}
                           className="w-full px-4 py-3 pb-12 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-600 focus:border-blue-500 focus:outline-none resize-none transition-colors"
                           required
                         />
                         
                         <div className="absolute bottom-3 left-3 flex gap-2">
                           <button 
                              type="button" 
                              onClick={() => setShowEmojiPickerReply(!showEmojiPickerReply)}
                              className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-1.5 rounded-md"
                              title="Add Emoji"
                           >
                              <Smile size={18} />
                           </button>
                           <label className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-1.5 rounded-md cursor-pointer" title="Add Image">
                              {uploadingImage ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                              <input type="file" className="hidden" accept="image/*" disabled={uploadingImage} onChange={(e) => handleImageUpload(e, 'reply')} />
                           </label>
                           <button 
                              type="button" 
                              onClick={() => openLinkModal('reply')}
                              className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-1.5 rounded-md"
                              title="Add Link"
                           >
                              <Link2 size={18} />
                           </button>
                         </div>
                         
                         {showEmojiPickerReply && (
                           <div ref={replyEmojiPickerRef} className="absolute bottom-full mb-2 left-0 z-50">
                               <EmojiPicker 
                                 theme={Theme.DARK} 
                                 onEmojiClick={onEmojiClickReply} 
                                 lazyLoadEmojis={true}
                                 style={{ width: '100%', maxWidth: '350px', backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)' }}
                               />
                           </div>
                         )}

                         <div className="absolute bottom-3 right-3">
                           <button
                             type="submit"
                             disabled={!newReply.trim() || !user}
                             className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 disabled:cursor-not-allowed disabled:text-white/50 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-md text-sm font-semibold"
                           >
                             <Send size={14} /> Send
                           </button>
                         </div>
                       </div>
                     </form>
                  </div>
                </div>

              </div>
            ) : filteredDiscussions.length === 0 ? (
              <div className="p-16 text-center text-zinc-500">
                 <div className="mx-auto w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <Users size={24} className="text-zinc-600" />
                 </div>
                 <p className="text-lg font-medium text-white mb-1">No Topics Found</p>
                 <p className="text-sm">Be the first to start a discussion in this category!</p>
              </div>
            ) : (
              /* Topic List View */
              <div className="divide-y divide-white/5">
                {filteredDiscussions.map(d => (
                  <div
                    key={d.id}
                    onClick={() => loadReplies(d)}
                    className="p-5 sm:p-6 hover:bg-white-[0.02] cursor-pointer transition-colors group flex gap-4 sm:gap-6 items-start"
                  >
                    <div className="hidden sm:flex flex-shrink-0">
                      {(() => {
                         const badge = getBadgeStyles(Number(d.author_likes || 0));
                         return (
                         <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${badge.bg} items-center justify-center text-sm font-bold border-2 ${badge.border} shadow-inner group-hover:scale-110 transition-transform duration-300 flex`} title={`${badge.name} Contributor`}>
                           {d.author.charAt(0).toUpperCase()}
                         </div>
                         );
                      })()}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border border-white/10 ${getCategoryTheme(d.category)}`}>
                          {d.category}
                        </span>
                        <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors line-clamp-1 flex items-center gap-2">
                          {d.title}
                          {d.author_role === 'admin' && (
                             <span className="text-[10px] bg-blue-600 px-1.5 py-0.5 rounded text-white font-bold flex items-center gap-1 shadow-md border border-blue-400/50" title={d.author_email}>Ketivee Staff</span>
                          )}
                        </h3>
                      </div>
                      
                      <p className="text-sm text-zinc-400 line-clamp-2 mb-3 leading-relaxed pr-4">
                         {d.content}
                      </p>
                      
                      <div className="flex items-center gap-4 sm:gap-6 text-xs font-medium text-zinc-500">
                        <span className="flex items-center gap-1.5 flex-wrap">
                           <div className="sm:hidden w-4 h-4 rounded-full bg-zinc-800 flex items-center justify-center text-[8px] text-white">
                              {d.author.charAt(0).toUpperCase()}
                           </div>
                           {d.author} • {timeAgo(d.timestamp)}
                           {d.updated_at && d.timestamp !== d.updated_at && new Date(d.updated_at).getTime() > new Date(d.timestamp).getTime() + 1000 && (
                             <span className="text-[10px] italic">(edited)</span>
                           )}
                        </span>
                        <span className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
                          <MessageCircle size={14} className="text-blue-400" /> {d.replies || 0}
                        </span>
                        <button
                          onClick={(e) => handleLike(d.id, e)}
                          className={`flex items-center gap-1.5 transition-colors bg-white/5 px-2 py-1 rounded ${likedDiscussions.has(d.id) ? 'text-pink-400 hover:text-pink-300 hover:bg-white/10' : 'hover:text-pink-400 hover:bg-white/10'}`}
                        >
                          <Heart size={14} className={likedDiscussions.has(d.id) ? "fill-pink-500 text-pink-500" : ""} /> {d.likes || 0}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
      </div>

      {showLinkModal && (
        <div className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div ref={linkModalRef} className="bg-[#121214] border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-4">Add Link</h3>
            <form onSubmit={submitLinkModal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Display Text</label>
                <input 
                  type="text" 
                  value={linkModalText}
                  onChange={(e) => setLinkModalText(e.target.value)}
                  placeholder="Text to display"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">URL</label>
                <input 
                  type="url" 
                  value={linkModalUrl}
                  onChange={(e) => setLinkModalUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
                  required
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowLinkModal(false)} className="text-zinc-500 hover:text-white px-4 py-2 font-medium transition-colors">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-xl font-bold shadow-lg transition-colors">Insert</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
