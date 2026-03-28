export default function MessageBubble({ message }) {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex items-end gap-2 mb-4 animate-slide-up ${isBot ? '' : 'flex-row-reverse'}`}>
      {isBot ? (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-md flex-shrink-0">
          D
        </div>
      ) : (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white text-xs font-bold shadow-md flex-shrink-0">
          U
        </div>
      )}
      <div
        className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${
          isBot
            ? 'bg-white text-gray-800 rounded-bl-sm'
            : 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-br-sm'
        }`}
      >
        {message.text}
        <div className={`text-xs mt-1 opacity-60 ${isBot ? 'text-gray-500' : 'text-purple-200'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
