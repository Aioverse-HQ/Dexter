# Dexter - Interactive Chatbot

A modern, animated chatbot UI built with **React**, **Vite**, and **TailwindCSS**.

## Features

- 💬 Conversational flow with typing indicators and smooth animations
- 🃏 Rich message types: text bubbles, carousels, quick replies, and media embeds
- 🎨 Purple/indigo gradient design with custom Tailwind animations
- ⚡ Fast build with Vite and tree-shaken TailwindCSS v3

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm test` | Run tests |
| `npm run test:watch` | Watch mode tests |

## Project Structure

```
src/
  components/
    ChatInput.jsx        # Message input bar
    CarouselCard.jsx     # Horizontal scrollable cards
    MediaEmbed.jsx       # Image / emoji-banner embeds
    MessageBubble.jsx    # Bot and user chat bubbles
    QuickReplies.jsx     # Pill-style quick reply buttons
    TypingIndicator.jsx  # Animated three-dot indicator
  chatbotLogic.js        # Flow definitions & input routing
  App.jsx                # Root component & flow orchestration
```
