import { Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment.development';

declare const google: any;

@Injectable({ providedIn: 'root' })
export class GoogleService {
  private CLIENT_ID = environment.GAPI_CLIENT_ID;
  private API_KEY = environment.GAPI_API_KEY;
  private DISCOVERY_DOC = environment.DISCOVERY_DOC;
  private SCOPES = environment.SCOPES;

  tokenClient: any;
  gapiInited = signal(false);
  gisInited = signal(false);

  /** Tracks whether the user is signed in */
  isSignedIn = signal(false);
  content = signal('');

  constructor() {
    gapi.load('client', this.initializeGapiClient.bind(this));

    this.tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: this.CLIENT_ID,
      scope: this.SCOPES,
      callback: '', // defined later
    });
    this.gisInited.set(true);
    this.maybeEnableButtons();
  }

  /** Sign in with Google */
  async signIn() {
    this.tokenClient.callback = async (resp: any) => {
      if (resp.error !== undefined) {
        throw resp;
      }
      this.isSignedIn.set(true);
      // await this.listFiles();
    };

    if (gapi.client.getToken() === null) {
      // Prompt the user to select a Google Account and ask for consent to share their data
      // when establishing a new session.
      // this.tokenClient.requestAccessToken({ prompt: 'consent' });
      this.tokenClient.requestAccessToken({ prompt: '' });
    } else {
      // Skip display of account chooser and consent dialog for an existing session.
      this.tokenClient.requestAccessToken({ prompt: '' });
    }
  }

  /** Sign out from Google */
  signOut(): void {
    const token = gapi.client.getToken();
    if (token !== null) {
      google.accounts.oauth2.revoke(token.access_token);
      gapi.client.setToken({ access_token: '' });

      this.content.set('');
      this.isSignedIn.set(false);
    }
  }

  private async initializeGapiClient() {
    console.log(this.API_KEY);
    await gapi.client.init({
      apiKey: this.API_KEY,
      discoveryDocs: [this.DISCOVERY_DOC],
    });
    this.gapiInited.set(true);
    this.maybeEnableButtons();
  }

  private maybeEnableButtons() {
    if (this.gapiInited() && this.gisInited()) {
      // Enable any buttons or UI elements that depend on gapi and gis being loaded
      console.log('GAPI and GIS are initialized');
    }
  }

  // private async listFiles() {
  //   let response;
  //   try {
  //     response = await gapi.client.drive.files.list({
  //       pageSize: 10,
  //       fields: 'files(id, name)',
  //     });
  //   } catch (err: any) {
  //     this.content.set('Error: ' + err.message);
  //     return;
  //   }
  //   const files = response.result.files;
  //   if (!files || files.length == 0) {
  //     this.content.set('No files found.');
  //     return;
  //   }
  //   // Flatten to string to display
  //   const output = files.reduce(
  //     (str: string, file: any) => `${str}${file.name} (${file.id})\n`,
  //     'Files:\n',
  //   );
  //   this.content.set(output);
  // }
}
