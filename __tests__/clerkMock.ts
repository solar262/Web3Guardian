interface ClerkMock {
  useUser: () => { isSignedIn: boolean; user: any };
  useAuth: () => { isSignedIn: boolean; isLoaded: boolean; userId: string | null };
  setSignedIn: () => void;
  setSignedOut: () => void;
}

let state = {
  isSignedIn: false,
  isLoaded: true,
  user: null,
  userId: null,
};

export const clerkMock: ClerkMock = {
  useUser: () => ({
    isSignedIn: state.isSignedIn,
    user: state.user,
  }),
  useAuth: () => ({
    isSignedIn: state.isSignedIn,
    isLoaded: state.isLoaded,
    userId: state.userId,
  }),
  setSignedIn: () => {
    state = {
      isSignedIn: true,
      isLoaded: true,
      user: {
        id: 'user_2jABCDE123456',
        fullName: 'Test User',
        primaryEmailAddress: {
          emailAddress: 'test@example.com',
        },
      },
      userId: 'user_2jABCDE123456',
    };
  },
  setSignedOut: () => {
    state = {
      isSignedIn: false,
      isLoaded: true,
      user: null,
      userId: null,
    };
  },
};