import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MessageBubble from './MessageBubble';

describe('MessageBubble', () => {
  it('renders bot message correctly', () => {
    const message = { text: 'Hello!', sender: 'bot', timestamp: Date.now() };
    render(<MessageBubble message={message} />);
    expect(screen.getByText('Hello!')).toBeDefined();
  });

  it('renders user message correctly', () => {
    const message = { text: 'Hi there', sender: 'user', timestamp: Date.now() };
    render(<MessageBubble message={message} />);
    expect(screen.getByText('Hi there')).toBeDefined();
  });
});
