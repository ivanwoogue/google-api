import { DriveService } from '@/drive/drive.service';
import { GoogleService } from '@/google/google.service';
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { environment } from '@environments/environment.development';

const FOLDER_NAME = environment.FOLDER;

@Component({
  selector: 'app-upload',
  imports: [CommonModule, MatButtonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'app-upload' },
})
export default class Upload {
  drive = inject(DriveService);
  google = inject(GoogleService);

  content = signal('');

  async onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    try {
      const uploaded = await this.drive.uploadFileToFolder(file, FOLDER_NAME);
      await this.listFiles();
      console.log('Uploaded to test folder:', uploaded);
    } catch (err) {
      console.error('Upload failed:', err);
    }
  }

  private async listFiles() {
    const folderId = await this.drive.getFolderId(FOLDER_NAME);
    if (!folderId) throw new Error(`Folder '${FOLDER_NAME}' not found`);

    const res = await gapi.client.drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      pageSize: 10,
      fields: 'files(id, name, mimeType, modifiedTime)',
    });

    const files = res.result.files;
    if (!files || files.length == 0) {
      this.content.set('No files found.');
      return;
    }

    const output = files.reduce(
      (str: string, file: any) => `${str}${file.name} ${file.id}\n`,
      'Files: \n',
    );

    this.content.set(output);
  }
}
