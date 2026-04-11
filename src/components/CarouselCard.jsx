export default function CarouselCard({ cards, onAction }) {
  return (
    <div className="mb-4 animate-slide-up">
      <div className="flex gap-3 overflow-x-auto pb-2 carousel-scroll">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-52 bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-200"
          >
            {(card.image || card.emoji) && (
              <div className="h-32 bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-4xl overflow-hidden">
                {card.emoji ? (
                  <span className="text-5xl">{card.emoji}</span>
                ) : (
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                )}
              </div>
            )}
            <div className="p-3">
              <h3 className="font-semibold text-gray-800 text-sm mb-1">{card.title}</h3>
              <p className="text-gray-500 text-xs mb-3 leading-relaxed">{card.description}</p>
              {card.action && (
                <button
                  onClick={() => onAction(card.action)}
                  className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-medium rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 active:scale-95"
                >
                  {card.action}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
