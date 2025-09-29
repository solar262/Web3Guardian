import { render, screen } from '@testing-library/react';
import { ClerkProvider, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { clerkMock } from './clerkMock';

// Mock Clerk's hooks
jest.mock('@clerk/nextjs', () => ({
  ...jest.requireActual('@clerk/nextjs'),
  useUser: () => clerkMock.useUser(),
  useAuth: () => clerkMock.useAuth(),
  UserButton: () => <div data-testid="user-button-mock" />, // Mock UserButton for easier testing
}));

describe('Authentication Components with Clerk', () => {
  // Reset the mock state before each test
  beforeEach(() => {
    clerkMock.setSignedOut();
  });

  describe('when user is signed out', () => {
    it('should render content inside <SignedOut>', () => {
      render(
        <ClerkProvider>
          <SignedOut>
            <p>You are signed out.</p>
          </SignedOut>
        </ClerkProvider>
      );
      expect(screen.getByText('You are signed out.')).toBeInTheDocument();
    });

    it('should not render content inside <SignedIn>', () => {
      render(
        <ClerkProvider>
          <SignedIn>
            <p>You are signed in.</p>
          </SignedIn>
        </ClerkProvider>
      );
      expect(screen.queryByText('You are signed in.')).not.toBeInTheDocument();
    });
  });

  describe('when user is signed in', () => {
    beforeEach(() => {
      clerkMock.setSignedIn();
    });

    it('should render content inside <SignedIn>', () => {
      render(
        <ClerkProvider>
          <SignedIn>
            <p>You are signed in.</p>
          </SignedIn>
        </ClerkProvider>
      );
      expect(screen.getByText('You are signed in.')).toBeInTheDocument();
    });

    it('should not render content inside <SignedOut>', () => {
      render(
        <ClerkProvider>
          <SignedOut>
            <p>You are signed out.</p>
          </SignedOut>
        </ClerkProvider>
      );
      expect(screen.queryByText('You are signed out.')).not.toBeInTheDocument();
    });

    it('should render the UserButton component when wrapped in <SignedIn>', () => {
      render(
        <ClerkProvider>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </ClerkProvider>
      );
      expect(screen.getByTestId('user-button-mock')).toBeInTheDocument();
    });
  });
});