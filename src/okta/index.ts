import OktaSignIn from '@okta/okta-signin-widget'
import { OktaAuth } from '@okta/okta-auth-js'

const oktaSignIn = new OktaSignIn({
  baseUrl: 'https://integrator-5368872.okta.com',
  clientId: '0oa1b1mshcf1Aj3jY698',
  redirectUri: import.meta.env.VITE_FRONTEND_BASE_URL + '/login/callback',
  authParams: {
    pkce: true,
    issuer: 'https://integrator-5368872.okta.com/oauth2/default',
    display: 'page',
    scopes: ['openid', 'profile', 'email'],
  },
  features: { registration: true },
})

const oktaAuth = new OktaAuth({
  issuer: 'https://integrator-5368872.okta.com/oauth2/default',
  clientId: '0oa1b1mshcf1Aj3jY698',
  redirectUri: window.location.origin + '/login/callback',
  scopes: ['openid', 'profile', 'email'],
})

export { oktaAuth, oktaSignIn }
