export default function MediaEmbed({ media }) {
  return (
    <div className="flex items-end gap-2 mb-4 animate-bounce-in">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-md flex-shrink-0">
        D
      </div>
      <div className="max-w-xs rounded-2xl rounded-bl-sm overflow-hidden shadow-md">
        {media.type === 'image' && (
          <img
            src={media.url}
            alt={media.alt || 'Media'}
            className="w-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        )}
        {media.type === 'emoji-banner' && (
          <div className="bg-gradient-to-br from-purple-100 to-indigo-100 p-6 text-center">
            <div className="text-6xl mb-2">{media.emoji}</div>
            {media.caption && <p className="text-gray-600 text-sm">{media.caption}</p>}
          </div>
        )}
        <div className="hidden bg-gray-100 p-4 items-center justify-center">
          <span className="text-gray-400 text-sm">Media unavailable</span>
        </div>
      </div>
    </div>
  );
}
