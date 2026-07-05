import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

describe('Navbar', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the promo banner', () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    renderNavbar();

    const banner = screen.getByTestId('promo-banner');
    expect(banner.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Free shipping on all orders over $50! Shop now and save.'
    );
  });

  it('renders the app title fetched from the backend', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => 'PolyTitle' })
    );

    renderNavbar();

    await waitFor(() =>
      expect(screen.getByTestId('navbar-title').textContent).toBe('PolyTitle')
    );
  });

  it('falls back to the default title when the backend is unavailable', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('offline'));
    vi.stubGlobal('fetch', fetchMock);

    renderNavbar();

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(screen.getByTestId('navbar-title').textContent).toBe('PolyShopping');
  });
});
