/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ChevronRight, 
  MessageSquare, 
  BarChart3, 
  Settings2, 
  ArrowLeft,
  User,
  Clock,
  Send,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Feedback {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
  status: 'pending' | 'replied';
  reply?: string;
}

type Page = 'home' | 'feedback-list' | 'feedback-detail';

// --- Mock Data ---

const INITIAL_FEEDBACK: Feedback[] = [
  {
    id: '1',
    userId: 'U1024',
    userName: '张三',
    content: '今天的红烧肉有点太咸了，希望能改进一下。',
    timestamp: '2026-04-16 12:30',
    status: 'pending'
  },
  {
    id: '2',
    userId: 'U2048',
    userName: '李四',
    content: '建议增加一些素食窗口，现在的选择有点少。',
    timestamp: '2026-04-15 18:15',
    status: 'replied',
    reply: '感谢您的建议，我们正在计划在下周增加一个素食专窗。'
  },
  {
    id: '3',
    userId: 'U3072',
    userName: '王五',
    content: '订餐系统非常好用，点赞！',
    timestamp: '2026-04-15 08:45',
    status: 'pending'
  }
];

// --- Components ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedFeedbackId, setSelectedFeedbackId] = useState<string | null>(null);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(INITIAL_FEEDBACK);

  const selectedFeedback = useMemo(() => 
    feedbacks.find(f => f.id === selectedFeedbackId),
    [feedbacks, selectedFeedbackId]
  );

  const navigateTo = (page: Page, id?: string) => {
    if (id) setSelectedFeedbackId(id);
    setCurrentPage(page);
  };

  const handleReply = (id: string, replyText: string) => {
    setFeedbacks(prev => prev.map(f => 
      f.id === id ? { ...f, status: 'replied', reply: replyText } : f
    ));
    setCurrentPage('feedback-list');
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      {/* iPhone 15 页面区域 (逻辑分辨率 390x844px) */}
      <div className="w-[390px] h-[844px] bg-[#F7F8FA] text-[#1A1A1A] font-sans relative overflow-hidden flex flex-col shadow-2xl selection:bg-orange-100">
        
        {/* 模拟移动端系统/网页容器头部 */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
          {/* 状态栏模拟 (占位) */}
          <div className="h-11 flex justify-between items-end px-6 pb-2 text-[13px] font-bold">
            <span>19:04</span>
            <div className="flex gap-1.5 items-center mb-0.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-5M9 20v-8M6 20v-11M3 20v-14M15 20v-2M18 20v-4M21 20v-7"/></svg>
              <span>5G</span>
              <div className="w-6 h-3 border border-black/20 rounded-sm p-0.5">
                <div className="w-full h-full bg-black rounded-px"></div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center px-4 h-[48px]">
            <div className="flex items-center w-16">
              {currentPage !== 'home' ? (
                <button 
                  onClick={() => navigateTo(currentPage === 'feedback-detail' ? 'feedback-list' : 'home')} 
                  className="p-2 -ml-2 active:bg-gray-100 rounded-full transition-colors"
                >
                  <ArrowLeft size={22} className="text-gray-800" />
                </button>
              ) : (
                <button className="p-2 -ml-2 active:bg-gray-100 rounded-full transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-800">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>
            
            <div className="flex flex-col items-center flex-1 min-w-0">
              <span className="text-[16px] font-bold truncate max-w-full">
                {currentPage === 'home' ? '饭卡通商家端' : currentPage === 'feedback-list' ? '意见反馈' : '反馈详情'}
              </span>
              <span className="text-[9px] text-gray-400 font-mono tracking-tighter scale-90">fk.hzsykj.com.cn</span>
            </div>

            <div className="flex items-center gap-1 justify-end w-16">
              <div className="bg-gray-100 px-2 py-0.5 rounded-full flex gap-1 items-center">
                <div className="w-1.2 h-1.2 bg-gray-500 rounded-full"></div>
                <div className="w-1.2 h-1.2 bg-gray-500 rounded-full"></div>
                <div className="w-1.2 h-1.2 bg-gray-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {currentPage === 'home' && (
              <motion.div 
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AdminHome onNavigate={navigateTo} />
              </motion.div>
            )}
            {currentPage === 'feedback-list' && (
              <motion.div 
                key="list"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <FeedbackList 
                  feedbacks={feedbacks} 
                  onNavigate={navigateTo} 
                  onBack={() => navigateTo('home')} 
                />
              </motion.div>
            )}
            {currentPage === 'feedback-detail' && selectedFeedback && (
              <motion.div 
                key="detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <FeedbackDetail 
                  feedback={selectedFeedback} 
                  onBack={() => navigateTo('feedback-list')}
                  onReply={handleReply}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* 底部 TabBar */}
        {currentPage === 'home' && (
          <nav className="bg-white border-t border-gray-100">
            <div className="flex justify-around py-1.5 pb-1">
              <div className="flex flex-col items-center text-orange-500">
                <Settings2 size={22} strokeWidth={2.5} />
                <span className="text-[10px] font-bold mt-0.5">设置</span>
              </div>
              <div className="flex flex-col items-center text-gray-300">
                <BarChart3 size={22} />
                <span className="text-[10px] font-medium mt-0.5">统计</span>
              </div>
            </div>
            {/* 底部横条指示器 */}
            <div className="h-6 flex justify-center items-start">
              <div className="w-32 h-1 bg-black/10 rounded-full mt-1"></div>
            </div>
          </nav>
        )}
        
        {/* 开发者辅助按钮 */}
        <div className="absolute bottom-24 right-4 bg-[#07c160] text-white px-3 py-1.5 rounded text-[10px] font-bold shadow-lg active:scale-95 transition-transform z-50">
          vConsole
        </div>
      </div>
    </div>
  );
}

// --- Page: Admin Home ---

function AdminHome({ onNavigate }: { onNavigate: (page: Page, id?: string) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-4"
    >
      <div className="space-y-4">
        <MenuItem 
          icon={<BarChart3 className="text-orange-500" size={20} />} 
          label="订餐统计" 
          onClick={() => {}} 
        />
        <MenuItem 
          icon={<Settings2 className="text-orange-500" size={20} />} 
          label="订餐规则" 
          onClick={() => {}} 
        />
        <MenuItem 
          icon={<MessageSquare className="text-orange-500" size={20} />} 
          label="意见反馈" 
          onClick={() => onNavigate('feedback-list')} 
          badge={2}
        />
      </div>
    </motion.div>
  );
}

// --- Page: Feedback List ---

function FeedbackList({ 
  feedbacks, 
  onNavigate, 
}: { 
  feedbacks: Feedback[], 
  onNavigate: (page: Page, id: string) => void,
  onBack: () => void
}) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'replied'>('all');

  const filteredFeedbacks = useMemo(() => {
    if (filter === 'all') return feedbacks;
    return feedbacks.filter(f => f.status === filter);
  }, [feedbacks, filter]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-full flex flex-col"
    >
      {/* 筛选标签栏 */}
      <div className="flex bg-white px-4 sticky top-0 z-30 border-b border-gray-50">
        <FilterTab 
          label="全部" 
          active={filter === 'all'} 
          onClick={() => setFilter('all')} 
          count={feedbacks.length}
        />
        <FilterTab 
          label="待处理" 
          active={filter === 'pending'} 
          onClick={() => setFilter('pending')} 
          count={feedbacks.filter(f => f.status === 'pending').length}
          color="text-orange-500"
        />
        <FilterTab 
          label="已回复" 
          active={filter === 'replied'} 
          onClick={() => setFilter('replied')} 
          count={feedbacks.filter(f => f.status === 'replied').length}
          color="text-green-500"
        />
      </div>

      <div className="p-4 space-y-3 flex-1">
        {filteredFeedbacks.map((item) => (
          <div 
            key={item.id}
            onClick={() => onNavigate('feedback-detail', item.id)}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 active:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <User size={16} />
                </div>
                <div>
                  <div className="font-bold text-sm">{item.userName}</div>
                  <div className="text-[10px] text-gray-400">{item.userId}</div>
                </div>
              </div>
              <div className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                item.status === 'replied' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
              }`}>
                {item.status === 'replied' ? '已回复' : '待处理'}
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2 mb-3 leading-relaxed">
              {item.content}
            </p>
            <div className="flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-50 pt-2">
              <div className="flex items-center gap-1">
                <Clock size={10} />
                {item.timestamp}
              </div>
              <div className="flex items-center text-orange-500 font-medium">
                查看详情 <ChevronRight size={12} />
              </div>
            </div>
          </div>
        ))}
        {filteredFeedbacks.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-2">
              <MessageSquare size={32} />
            </div>
            <p className="text-gray-400 text-sm">暂无该状态下的反馈</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// --- Filter Tab Helper ---
function FilterTab({ 
  label, 
  active, 
  onClick, 
  count,
  color = "text-gray-900"
}: { 
  label: string, 
  active: boolean, 
  onClick: () => void,
  count: number,
  color?: string
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 py-3 text-sm font-bold relative transition-colors ${
        active ? color : 'text-gray-400'
      }`}
    >
      <div className="flex items-center justify-center gap-1.5">
        {label}
        {count > 0 && <span className="text-[10px] opacity-60 font-medium">({count})</span>}
      </div>
      {active && (
        <motion.div 
          layoutId="activeTab"
          className={`absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full ${
            color.replace('text-', 'bg-')
          }`}
        />
      )}
    </button>
  );
}

// --- Page: Feedback Detail ---

function FeedbackDetail({ 
  feedback, 
  onReply
}: { 
  feedback: Feedback, 
  onBack: () => void,
  onReply: (id: string, reply: string) => void
}) {
  const [replyText, setReplyText] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-4 space-y-6"
    >
      {/* User Feedback Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
            <User size={20} />
          </div>
          <div>
            <div className="font-bold">{feedback.userName}</div>
            <div className="text-xs text-gray-400 flex items-center gap-1">
              <Clock size={12} /> {feedback.timestamp}
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-[15px] leading-relaxed">
          {feedback.content}
        </div>
      </div>

      {/* Admin Reply Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-500 px-1">
          <MessageSquare size={16} />
          管理员回复
        </div>
        
        {feedback.status === 'replied' ? (
          <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 text-[15px] leading-relaxed relative">
            <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1 rounded-full shadow-sm">
              <CheckCircle2 size={14} />
            </div>
            {feedback.reply}
          </div>
        ) : (
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <textarea 
              className="w-full h-32 text-sm bg-gray-50 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-orange-500/50 resize-none"
              placeholder="请输入您的回复内容..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />
            <button 
              onClick={() => replyText.trim() && onReply(feedback.id, replyText)}
              disabled={!replyText.trim()}
              className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:bg-orange-600 transition-colors disabled:opacity-50"
            >
              <Send size={18} />
              提交回复
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// --- Helper Components ---

function MenuItem({ 
  icon, 
  label, 
  onClick,
  badge
}: { 
  icon: React.ReactNode, 
  label: string, 
  onClick: () => void,
  badge?: number
}) {
  return (
    <div 
      onClick={onClick}
      className="bg-white mx-4 py-4 px-4 flex items-center justify-between border-b border-gray-50 active:bg-gray-50 transition-colors cursor-pointer first:rounded-t-xl last:rounded-b-xl last:border-b-0"
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {badge && (
          <span className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            {badge}
          </span>
        )}
        <ChevronRight size={20} className="text-gray-300" />
      </div>
    </div>
  );
}
