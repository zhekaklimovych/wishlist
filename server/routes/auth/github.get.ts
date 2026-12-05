import { sendRedirect } from 'nuxt/server';
// GET /auth/github
export default defineOAuthGitHubEventHandler({
  async onSuccess(event, { user }) {
    await setUserSession(event, {
      user: {
        login: user.login,
        name: user.name || user.login,
        avatarUrl: user.avatar_url,
      },
    });

    return sendRedirect(event, '/lists');
  },
  onError(event, error) {
    console.error('Login error via GitHub', error);
    return sendRedirect(event, '/');
  },
});
