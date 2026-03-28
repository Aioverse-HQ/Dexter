import { useState, useEffect, useRef } from 'react';
import MessageBubble from './components/MessageBubble';
import CarouselCard from './components/CarouselCard';
import QuickReplies from './components/QuickReplies';
import MediaEmbed from './components/MediaEmbed';
import TypingIndicator from './components/TypingIndicator';
import ChatInput from './components/ChatInput';
import { FLOW, resolveUserInput } from './chatbotLogic';

function createMessage(text, sender = 'bot') {
  return { id: Date.now() + Math.random(), text, sender, timestamp: Date.now(), type: 'text' };
}

function createItem(type, data) {
  return { id: Date.now() + Math.random(), type, data, timestamp: Date.now() };
}

export default function App() {
  const [items, setItems] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [items, isTyping]);

  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  // Use a ref so processFlow can call itself recursively without circular deps
  const processFlowRef = useRef(null);

  const processFlow = async (flowKey) => {
    const step = FLOW[flowKey];
    if (!step) return;

    setIsDisabled(true);

    // Process messages
    if (step.messages) {
      for (const msg of step.messages) {
        setIsTyping(true);
        await new Promise((res) => setTimeout(res, msg.delay || 800));
        setIsTyping(false);
        addItem(createMessage(msg.text, 'bot'));
        await new Promise((res) => setTimeout(res, 200));
      }
    }

    // Process media
    if (step.media) {
      setIsTyping(true);
      await new Promise((res) => setTimeout(res, 600));
      setIsTyping(false);
      addItem(createItem('media', step.media));
      await new Promise((res) => setTimeout(res, 300));
    }

    // Process carousel
    if (step.carousel) {
      await new Promise((res) => setTimeout(res, 300));
      addItem(createItem('carousel', step.carousel));
      await new Promise((res) => setTimeout(res, 300));
    }

    // Continue to next step
    if (step.after) {
      await processFlowRef.current(step.after);
    } else if (step.quickReplies) {
      addItem(createItem('quickReplies', step.quickReplies));
      setIsDisabled(false);
    } else {
      setIsDisabled(false);
    }
  };

  processFlowRef.current = processFlow;

  const handleQuickReply = async (reply) => {
    // Remove the last quick replies from display
    setItems((prev) => prev.filter((item) => item.type !== 'quickReplies'));
    // Add user message
    addItem(createMessage(reply, 'user'));
    await new Promise((res) => setTimeout(res, 400));
    const flowKey = resolveUserInput(reply);
    await processFlow(flowKey);
  };

  const handleUserSend = async (text) => {
    setItems((prev) => prev.filter((item) => item.type !== 'quickReplies'));
    addItem(createMessage(text, 'user'));
    await new Promise((res) => setTimeout(res, 400));
    const flowKey = resolveUserInput(text);
    await processFlow(flowKey);
  };

  const handleCardAction = async (action) => {
    addItem(createMessage(action, 'user'));
    await new Promise((res) => setTimeout(res, 400));
    const flowKey = resolveUserInput(action);
    await processFlow(flowKey);
  };

  // Start the greeting flow on mount (guard prevents StrictMode double-invoke)
  const hasInitialized = useRef(false);
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    processFlowRef.current('greeting');
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-gray-50 rounded-3xl shadow-2xl overflow-hidden flex flex-col" style={{ height: '700px' }}>
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-4 flex items-center gap-3 shadow-md">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg">
              D
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h1 className="text-white font-semibold text-base">Dexter</h1>
            <p className="text-purple-200 text-xs">Always here to help ✨</p>
          </div>
          <div className="ml-auto flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 chat-scroll">
          {items.map((item) => {
            if (item.type === 'text') {
              return <MessageBubble key={item.id} message={item} />;
            }
            if (item.type === 'carousel') {
              return <CarouselCard key={item.id} cards={item.data} onAction={handleCardAction} />;
            }
            if (item.type === 'quickReplies') {
              return <QuickReplies key={item.id} replies={item.data} onSelect={handleQuickReply} />;
            }
            if (item.type === 'media') {
              return <MediaEmbed key={item.id} media={item.data} />;
            }
            return null;
          })}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <ChatInput onSend={handleUserSend} disabled={isDisabled} />
      </div>
    </div>
  );
}
