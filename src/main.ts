import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
    OWL_DATE_TIME_LOCALE,
    OptionsTokens,
} from '../projects/picker/src/public_api';
import { AppComponent } from './app/app.component';
import { noop } from 'rxjs';

bootstrapApplication(AppComponent, {
    providers: [
        provideZoneChangeDetection(),
        provideAnimations(),
        {
            provide: OWL_DATE_TIME_LOCALE,
            useValue: 'en-US',
        },
        {
            provide: OptionsTokens.multiYear,
            useFactory: () => ({ yearRows: 5, yearsPerRow: 3 }),
        },
    ],
}).then(noop);
