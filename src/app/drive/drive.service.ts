import { Injectable } from '@angular/core';

declare const google: any;

@Injectable({
  providedIn: 'root',
})
export class DriveService {
  constructor() {}

  async uploadFileToFolder(
    file: File,
    folderName: string,
  ): Promise<gapi.client.drive.File> {
    const folderId = await this.getFolderId(folderName);
    if (!folderId) throw new Error('Folder not found');

    // Metadata for Google Drive
    const metadata = {
      name: file.name,
      mimeType: file.type,
      parents: [folderId], // this puts it inside the folder
    };

    // Build multipart body using FormData
    const form = new FormData();
    form.append(
      'metadata',
      new Blob([JSON.stringify(metadata)], { type: 'application/json' }),
    );
    form.append('file', file);

    // Get the OAuth token from gapi
    const token = gapi.auth.getToken()?.access_token;
    if (!token) throw new Error('User not authenticated');

    // Use fetch here, since gapi.client.request doesn’t accept FormData directly
    const res = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
      {
        method: 'POST',
        headers: new Headers({ Authorization: 'Bearer ' + token }),
        body: form,
      },
    );

    if (!res.ok) {
      throw new Error(`Upload failed: ${res.statusText}`);
    }

    return res.json();
  }

  async getFolderId(folderName: string) {
    const res = await gapi.client.drive.files.list({
      q: `name='${folderName}' and mimeType='application/vnd.google-apps.folder' and 'root' in parents`,
      fields: 'files(id, name)',
    });

    const folder = res.result.files?.[0];
    console.log('Folder:', folder);
    return folder ? folder.id! : null;
  }
}
