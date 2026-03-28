import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import QuickReplies from './QuickReplies';

describe('QuickReplies', () => {
  it('renders all reply buttons', () => {
    const replies = ['Yes', 'No', 'Maybe'];
    render(<QuickReplies replies={replies} onSelect={() => {}} />);
    replies.forEach((reply) => {
      expect(screen.getByText(reply)).toBeDefined();
    });
  });

  it('calls onSelect when a button is clicked', () => {
    const onSelect = vi.fn();
    render(<QuickReplies replies={['Yes']} onSelect={onSelect} />);
    fireEvent.click(screen.getByText('Yes'));
    expect(onSelect).toHaveBeenCalledWith('Yes');
  });
});
