export const environment = {
  production: false,
  msalConfig: {
    auth: {
      clientId: 'YOUR_CLIENT_ID_HERE', // Wird durch localStorage überschrieben wenn gesetzt
      authority: 'https://login.microsoftonline.com/consumers',
      redirectUri: 'http://localhost:4200'
    }
  },
  apiConfig: {
    scopes: ['User.Read', 'Files.Read', 'Files.Read.All'],
    uri: 'https://graph.microsoft.com/v1.0'
  }
};
