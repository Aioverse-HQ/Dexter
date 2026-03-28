const BOT_NAME = 'Dexter';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const FLOW = {
  greeting: {
    messages: [
      { text: "👋 Hi! I'm Dexter, your interactive assistant.", delay: 500 },
      { text: "I can help you discover products, answer questions, and more!", delay: 1200 },
    ],
    after: 'main_menu',
  },
  main_menu: {
    quickReplies: ['🛍️ Browse Products', '💡 Get Help', '🎯 Features', '📞 Contact Us'],
  },
  browse_products: {
    messages: [{ text: "Great choice! Here are some of our top picks for you:", delay: 600 }],
    after: 'product_carousel',
  },
  product_carousel: {
    carousel: [
      { emoji: '🎧', title: 'Pro Headphones', description: 'Noise-canceling with 30hr battery life', action: 'Add to Cart' },
      { emoji: '⌚', title: 'Smart Watch', description: 'Health tracking & notifications', action: 'Learn More' },
      { emoji: '📱', title: 'Wireless Charger', description: 'Fast charge up to 15W, Qi compatible', action: 'Buy Now' },
      { emoji: '💻', title: 'Laptop Stand', description: 'Ergonomic aluminum design', action: 'See Details' },
    ],
    after: 'product_cta',
  },
  product_cta: {
    quickReplies: ['🔍 See More', '⭐ View Favorites', '🏠 Main Menu'],
  },
  get_help: {
    messages: [
      { text: "Of course! I'm here to help. What do you need assistance with?", delay: 600 },
    ],
    after: 'help_options',
  },
  help_options: {
    quickReplies: ['📦 Track Order', '🔄 Returns & Refunds', '🔐 Account Help', '🏠 Main Menu'],
  },
  features: {
    messages: [{ text: "Here's what makes Dexter special:", delay: 600 }],
    after: 'features_media',
  },
  features_media: {
    media: { type: 'emoji-banner', emoji: '🚀', caption: 'Powered by AI for smarter conversations' },
    after: 'features_cards',
  },
  features_cards: {
    carousel: [
      { emoji: '🤖', title: 'AI-Powered', description: 'Natural language understanding for fluid conversations' },
      { emoji: '⚡', title: 'Instant Replies', description: 'Zero wait time with smart auto-responses' },
      { emoji: '🎨', title: 'Rich Media', description: 'Cards, carousels, images & quick replies' },
      { emoji: '🔒', title: 'Secure', description: 'End-to-end encrypted conversations' },
    ],
    after: 'features_cta',
  },
  features_cta: {
    quickReplies: ['🚀 Get Started', '🏠 Main Menu'],
  },
  contact: {
    messages: [
      { text: "You can reach our team anytime!", delay: 600 },
      { text: "📧 support@dexter.ai\n📱 +1 (800) DEXTER-1\n⏰ 24/7 Support", delay: 1200 },
    ],
    after: 'contact_options',
  },
  contact_options: {
    quickReplies: ['💬 Live Chat', '📧 Send Email', '🏠 Main Menu'],
  },
  add_to_cart: {
    messages: [{ text: "✅ Added to your cart! Would you like to continue browsing?", delay: 600 }],
    after: 'product_cta',
  },
  default: {
    messages: [{ text: "I didn't quite catch that. Let me show you what I can do!", delay: 600 }],
    after: 'main_menu',
  },
};

export function resolveUserInput(input) {
  const lower = input.toLowerCase();
  if (lower.includes('contact') || lower.includes('reach') || lower.includes('email')) return 'contact';
  if (lower.includes('browse') || lower.includes('product') || lower.includes('shop')) return 'browse_products';
  if (lower.includes('help') || lower.includes('support') || lower.includes('assist')) return 'get_help';
  if (lower.includes('feature') || lower.includes('capability') || lower.includes('what can')) return 'features';
  if (lower.includes('add to cart') || lower.includes('buy') || lower.includes('purchase')) return 'add_to_cart';
  if (lower.includes('main menu') || lower.includes('home') || lower.includes('back')) return 'main_menu';
  if (lower.includes('see more') || lower.includes('more')) return 'browse_products';
  if (lower.includes('track') || lower.includes('order')) return 'help_options';
  if (lower.includes('return') || lower.includes('refund')) return 'help_options';
  if (lower.includes('account')) return 'help_options';
  if (lower.includes('live chat')) return 'contact';
  if (lower.includes('get started')) return 'browse_products';
  if (lower.includes('favorites') || lower.includes('favourite')) return 'browse_products';
  return 'default';
}
