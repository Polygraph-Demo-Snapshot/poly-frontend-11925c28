import { render, screen, waitFor } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the app title fetched from the backend in heading and copyright', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => 'PolyTitle' })
    );

    render(<Footer />);

    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(
        'PolyTitle'
      )
    );
    expect(
      screen.getByText('© 2026 PolyTitle. All rights reserved.')
    ).toBeDefined();
  });

  it('falls back to the default title when the backend is unavailable', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('offline'));
    vi.stubGlobal('fetch', fetchMock);

    render(<Footer />);

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(
      'PolyShopping'
    );
  });
});
