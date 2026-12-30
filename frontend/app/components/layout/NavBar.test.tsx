import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import NavBar from './NavBar';

const { replaceMock, pathnameMock } = vi.hoisted(() => ({
  replaceMock: vi.fn(),
  pathnameMock: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: replaceMock }),
  usePathname: pathnameMock,
}));

vi.mock('../../shared/ThemeToggle', () => ({
  default: () => <button type="button">Theme</button>,
}));

describe('NavBar logout', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('accessToken', 'token');
    localStorage.setItem('username', 'operator');
    pathnameMock.mockReturnValue('/dashboard');
    replaceMock.mockReset();
  });

  it('clears authentication state, updates the UI and redirects to login', () => {
    render(<NavBar />);

    expect(screen.getByText('operator')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Logout' }));

    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('username')).toBeNull();
    expect(screen.queryByText('operator')).not.toBeInTheDocument();
    expect(replaceMock).toHaveBeenCalledWith('/login');
  });
});
