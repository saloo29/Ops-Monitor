import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import AuthGuard from './AuthGuard';

const { pathnameMock, replaceMock } = vi.hoisted(() => ({
  pathnameMock: vi.fn(),
  replaceMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  usePathname: pathnameMock,
  useRouter: () => ({ replace: replaceMock }),
}));

const validToken = () => {
  const encode = (value: object) => btoa(JSON.stringify(value));
  return `${encode({ alg: 'none' })}.${encode({ sub: 'user-1' })}.signature`;
};

describe('AuthGuard', () => {
  beforeEach(() => {
    localStorage.clear();
    pathnameMock.mockReturnValue('/dashboard');
    replaceMock.mockReset();
  });

  it('redirects unauthenticated users and preserves the requested destination', async () => {
    window.history.pushState({}, '', '/incidents?page=2');
    pathnameMock.mockReturnValue('/incidents');

    render(<AuthGuard><p>protected content</p></AuthGuard>);

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith(
      '/login?returnTo=%2Fincidents%3Fpage%3D2'
    ));
    expect(screen.queryByText('protected content')).not.toBeInTheDocument();
    expect(localStorage.getItem('accessToken')).toBeNull();
  });

  it('shows loading and clears an expired token safely', async () => {
    localStorage.setItem('accessToken', validToken());
    const firstRender = render(<AuthGuard><p>protected content</p></AuthGuard>);

    expect(screen.getByRole('status')).toHaveTextContent('Checking authentication...');
    firstRender.unmount();

    const encode = (value: object) => btoa(JSON.stringify(value));
    const expiredToken = `${encode({ alg: 'none' })}.${encode({ exp: 1 })}.signature`;
    localStorage.setItem('accessToken', expiredToken);
    pathnameMock.mockReturnValue('/dashboard');

    render(<AuthGuard><p>protected content</p></AuthGuard>);

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith(
      expect.stringContaining('/login?returnTo=')
    ));
    expect(localStorage.getItem('accessToken')).toBeNull();
  });
});
