import { describe, it, expect } from 'vitest';
import { resolveUserInput, FLOW } from './chatbotLogic';

describe('resolveUserInput', () => {
  it('resolves browse products', () => {
    expect(resolveUserInput('browse products')).toBe('browse_products');
    expect(resolveUserInput('I want to shop')).toBe('browse_products');
  });

  it('resolves get help', () => {
    expect(resolveUserInput('I need help')).toBe('get_help');
    expect(resolveUserInput('support please')).toBe('get_help');
  });

  it('resolves features', () => {
    expect(resolveUserInput('show features')).toBe('features');
  });

  it('resolves contact', () => {
    expect(resolveUserInput('contact support')).toBe('contact');
  });

  it('resolves main menu', () => {
    expect(resolveUserInput('go home')).toBe('main_menu');
    expect(resolveUserInput('Main Menu')).toBe('main_menu');
  });

  it('returns default for unknown input', () => {
    expect(resolveUserInput('xyzabc123')).toBe('default');
  });
});

describe('FLOW', () => {
  it('has a greeting flow', () => {
    expect(FLOW.greeting).toBeDefined();
    expect(FLOW.greeting.messages).toBeDefined();
  });

  it('has main_menu quick replies', () => {
    expect(FLOW.main_menu).toBeDefined();
    expect(FLOW.main_menu.quickReplies).toBeInstanceOf(Array);
  });

  it('has product carousel', () => {
    expect(FLOW.product_carousel).toBeDefined();
    expect(FLOW.product_carousel.carousel).toBeInstanceOf(Array);
  });
});
