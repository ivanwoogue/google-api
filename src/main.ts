import { DriveService } from '@/drive/drive.service';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig)
  .then((ref) => {
    const driveService = ref.injector.get(DriveService, null, {
      optional: true,
    });
    ``;
    // @ts-ignore — attach to window for script callback
    window.gapiLoaded = driveService?.gapiLoaded;
    // @ts-ignore — attach to window for script callback
    window.gisLoaded = driveService?.gisLoaded;
  })
  .catch((err) => console.error(err));
