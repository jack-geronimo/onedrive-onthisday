import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { 
  MSAL_INSTANCE, 
  MsalService, 
  MsalGuard, 
  MsalBroadcastService,
  MsalModule
} from '@azure/msal-angular';
import { 
  IPublicClientApplication, 
  PublicClientApplication,
  InteractionType,
  BrowserCacheLocation
} from '@azure/msal-browser';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

// MSAL Factory Function
export function MSALInstanceFactory(): IPublicClientApplication {
  // Get client ID from localStorage or use default
  const clientId = localStorage.getItem('onedrive_client_id') || environment.msalConfig.auth.clientId;
  
  return new PublicClientApplication({
    auth: {
      clientId: clientId,
      authority: environment.msalConfig.auth.authority,
      redirectUri: environment.msalConfig.auth.redirectUri
    },
    cache: {
      cacheLocation: BrowserCacheLocation.LocalStorage,
      storeAuthStateInCookie: false
    }
  });
}

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimations(),
    provideHttpClient(withInterceptorsFromDi()),
    importProvidersFrom(MsalModule),
    {
      provide: MSAL_INSTANCE,
      useFactory: MSALInstanceFactory
    },
    MsalService,
    MsalGuard,
    MsalBroadcastService
  ]
}).catch(err => console.error(err));
