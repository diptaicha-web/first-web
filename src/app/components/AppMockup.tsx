import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Check, BookOpen, Sparkles, Zap } from "lucide-react";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export function AppMockup() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Review design mockups", completed: true },
    { id: 2, text: "Update project documentation", completed: false },
    { id: 3, text: "Schedule team meeting", completed: false },
  ]);
  
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showNewTask, setShowNewTask] = useState(false);
  const nextIdRef = useRef(4); // Track the next available ID

  // Animation sequence
  useEffect(() => {
    const sequence = async () => {
      // Wait 2 seconds
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Start typing animation
      setIsTyping(true);
      const taskText = "Create landing page design";
      
      for (let i = 0; i <= taskText.length; i++) {
        setInputValue(taskText.slice(0, i));
        await new Promise(resolve => setTimeout(resolve, 80));
      }
      
      // Wait a bit
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Add the task
      setShowNewTask(true);
      const newTaskId = nextIdRef.current;
      nextIdRef.current += 1; // Increment for next time
      
      const newTask = {
        id: newTaskId,
        text: taskText,
        completed: false
      };
      setTasks(prev => [...prev, newTask]);
      
      // Clear input
      await new Promise(resolve => setTimeout(resolve, 300));
      setInputValue("");
      setIsTyping(false);
      setShowNewTask(false);
      
      // Wait before restarting
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Remove the added task and restart
      setTasks(prev => prev.filter(t => t.id !== newTaskId));
    };

    sequence();
    const interval = setInterval(sequence, 10000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto flex justify-center items-center relative px-4 gap-0 scale-[0.5] md:scale-100 origin-top">
      {/* Static Onboarding iPhone - Background */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-0 translate-y-[200px]"
      >
        {/* iPhone Bezel */}
        <div className="relative w-[380px] h-[780px] bg-black rounded-[60px] p-3 shadow-2xl">
          {/* Inner Screen Bezel */}
          <div className="relative w-full h-full bg-white rounded-[48px] overflow-hidden">
            {/* iOS Status Bar */}
            <div className="absolute top-0 left-0 right-0 z-50">
              {/* Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-9 bg-black rounded-full"></div>
              
              {/* Status Bar Content */}
              <div className="flex items-center justify-between px-8 pt-4 text-black">
                <span className="text-sm font-semibold">9:41</span>
                <div className="flex items-center gap-1">
                  {/* Signal */}
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M0 13h2v3H0v-3zm4-3h2v6H4v-6zm4-3h2v9H8V7zm4-4h2v13h-2V3z"/>
                  </svg>
                  {/* WiFi */}
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C3.589 0 0 3.589 0 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm0 14c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6z"/>
                    <path d="M8 4c-2.206 0-4 1.794-4 4h1.5c0-1.378 1.122-2.5 2.5-2.5s2.5 1.122 2.5 2.5H12c0-2.206-1.794-4-4-4z"/>
                  </svg>
                  {/* Battery */}
                  <svg className="w-6 h-4" viewBox="0 0 24 12" fill="currentColor">
                    <rect x="0" y="1" width="20" height="10" rx="2" stroke="currentColor" fill="none" strokeWidth="1"/>
                    <rect x="2" y="3" width="14" height="6" rx="1" fill="currentColor"/>
                    <rect x="21" y="4" width="2" height="4" rx="1" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Onboarding Content */}
            <div className="absolute inset-0 pt-16 overflow-hidden">
              <div className="bg-white h-full flex flex-col items-center justify-center p-6">
                {/* Minimal Illustration - Book with sparkles */}
                <div className="mb-4 relative">
                  {/* Main book illustration */}
                  <svg width="120" height="120" viewBox="0 0 200 200" fill="none" className="mx-auto">
                    {/* Book pages */}
                    <rect x="60" y="50" width="80" height="100" rx="4" stroke="#E5E7EB" strokeWidth="2" fill="none"/>
                    <rect x="65" y="55" width="70" height="90" rx="2" stroke="#D1D5DB" strokeWidth="2" fill="none"/>
                    
                    {/* Book spine */}
                    <path d="M60 50 L60 150" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round"/>
                    
                    {/* Text lines */}
                    <line x1="75" y1="75" x2="115" y2="75" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="75" y1="85" x2="125" y2="85" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="75" y1="95" x2="110" y2="95" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round"/>
                    
                    {/* Sparkle 1 */}
                    <path d="M150 40 L152 46 L158 48 L152 50 L150 56 L148 50 L142 48 L148 46 Z" fill="#3B82F6"/>
                    
                    {/* Sparkle 2 */}
                    <path d="M45 70 L46 74 L50 75 L46 76 L45 80 L44 76 L40 75 L44 74 Z" fill="#8B5CF6"/>
                    
                    {/* Sparkle 3 */}
                    <path d="M155 120 L157 126 L163 128 L157 130 L155 136 L153 130 L147 128 L153 126 Z" fill="#E879F9"/>
                  </svg>
                </div>

                {/* Onboarding Text */}
                <div className="text-center space-y-2 mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Welcome to Reader</h2>
                  <p className="text-gray-500 text-sm max-w-xs px-4">
                    AI-powered note-taking that helps you capture, organize, and discover insights
                  </p>
                </div>

                {/* Feature Pills */}
                <div className="space-y-2 w-full max-w-xs mb-6">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-2xl border border-blue-100">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">AI Insights</p>
                      <p className="text-xs text-gray-500">Smart connections</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-2xl border border-purple-100">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">Smart Reading</p>
                      <p className="text-xs text-gray-500">Highlight & learn</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-fuchsia-50 rounded-2xl border border-fuchsia-100">
                    <div className="w-8 h-8 rounded-full bg-fuchsia-100 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-fuchsia-500" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">Fast Capture</p>
                      <p className="text-xs text-gray-500">Save anything</p>
                    </div>
                  </div>
                </div>

                {/* Progress Dots */}
                <div className="flex gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                </div>

                {/* CTA Button */}
                <button className="w-full max-w-xs px-6 py-3 bg-blue-600 text-white rounded-full font-medium text-sm">
                  Get Started
                </button>
              </div>
            </div>

            {/* iOS Home Indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-900/30 rounded-full"></div>
          </div>
        </div>

        {/* iPhone Buttons - Volume */}
        <div className="absolute -left-1 top-32 w-1 h-12 bg-gray-800 rounded-l"></div>
        <div className="absolute -left-1 top-48 w-1 h-12 bg-gray-800 rounded-l"></div>
        
        {/* iPhone Button - Power */}
        <div className="absolute -right-1 top-40 w-1 h-16 bg-gray-800 rounded-r"></div>
      </motion.div>

      {/* Animated Tasks iPhone - Foreground (overlapping) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 -ml-[100px]"
      >
        {/* iPhone Bezel */}
        <div className="relative w-[380px] h-[780px] bg-black rounded-[60px] p-3 shadow-2xl">
          {/* Inner Screen Bezel */}
          <div className="relative w-full h-full bg-white rounded-[48px] overflow-hidden">
            {/* iOS Status Bar */}
            <div className="absolute top-0 left-0 right-0 z-50">
              {/* Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-9 bg-black rounded-full"></div>
              
              {/* Status Bar Content */}
              <div className="flex items-center justify-between px-8 pt-4 text-black">
                <span className="text-sm font-semibold">9:41</span>
                <div className="flex items-center gap-1">
                  {/* Signal */}
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M0 13h2v3H0v-3zm4-3h2v6H4v-6zm4-3h2v9H8V7zm4-4h2v13h-2V3z"/>
                  </svg>
                  {/* WiFi */}
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C3.589 0 0 3.589 0 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm0 14c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6z"/>
                    <path d="M8 4c-2.206 0-4 1.794-4 4h1.5c0-1.378 1.122-2.5 2.5-2.5s2.5 1.122 2.5 2.5H12c0-2.206-1.794-4-4-4z"/>
                  </svg>
                  {/* Battery */}
                  <svg className="w-6 h-4" viewBox="0 0 24 12" fill="currentColor">
                    <rect x="0" y="1" width="20" height="10" rx="2" stroke="currentColor" fill="none" strokeWidth="1"/>
                    <rect x="2" y="3" width="14" height="6" rx="1" fill="currentColor"/>
                    <rect x="21" y="4" width="2" height="4" rx="1" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* App Content - Scrollable */}
            <div className="absolute inset-0 pt-16 overflow-y-auto">
              <motion.div 
                className="bg-white min-h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Header */}
                <div className="border-b border-gray-100 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Today's Tasks</h2>
                      <p className="text-gray-500 mt-1 text-sm">Monday, January 19</p>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 to-fuchsia-400"></div>
                    </div>
                  </div>
                </div>

                {/* Task Input */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-4 border-2 border-transparent focus-within:border-blue-500 transition-colors">
                    <Plus className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={inputValue}
                      readOnly
                      placeholder="Add a new task..."
                      className="flex-1 bg-transparent text-gray-900 placeholder:text-gray-400 outline-none text-base"
                    />
                    {inputValue && (
                      <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center cursor-pointer"
                      >
                        <Check className="w-5 h-5 text-white" />
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* Tasks List */}
                <div className="p-6 space-y-3">
                  <AnimatePresence mode="popLayout">
                    {tasks.map((task, index) => (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <motion.div
                          whileTap={{ scale: 0.9 }}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${
                            task.completed
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300 group-hover:border-gray-400'
                          }`}
                        >
                          {task.completed && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            >
                              <Check className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                        </motion.div>
                        <span className={`flex-1 text-base ${
                          task.completed ? 'text-gray-400 line-through' : 'text-gray-900'
                        }`}>
                          {task.text}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer Stats */}
                <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {tasks.filter(t => t.completed).length} of {tasks.length} completed
                    </span>
                    <span className="text-blue-600 font-medium">View all →</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* iOS Home Indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-900/30 rounded-full"></div>
          </div>
        </div>

        {/* iPhone Buttons - Volume */}
        <div className="absolute -left-1 top-32 w-1 h-12 bg-gray-800 rounded-l"></div>
        <div className="absolute -left-1 top-48 w-1 h-12 bg-gray-800 rounded-l"></div>
        
        {/* iPhone Button - Power */}
        <div className="absolute -right-1 top-40 w-1 h-16 bg-gray-800 rounded-r"></div>
      </motion.div>
    </div>
  );
}