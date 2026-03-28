export default function QuickReplies({ replies, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 mb-4 animate-fade-in">
      {replies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onSelect(reply)}
          className="px-4 py-2 bg-white border-2 border-purple-300 text-purple-700 text-sm font-medium rounded-full hover:bg-purple-50 hover:border-purple-500 transition-all duration-200 active:scale-95 shadow-sm"
        >
          {reply}
        </button>
      ))}
    </div>
  );
}
