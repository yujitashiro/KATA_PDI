import { inject, Injectable } from '@angular/core';
import { SpacexService } from '../services/spacex';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { getLaunchById, getLaunchByIdFailure, getLaunchByIdSuccess, loadLaunches, loadLaunchesFailure, loadLaunchesSuccess } from './launch.actions';
import { switchMap, map, catchError, of } from 'rxjs';


@Injectable()
export class LaunchEffects {
    private actions$ = inject(Actions);

    constructor(
        private spacexService: SpacexService,
    ) { }

    loadLaunches$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadLaunches),
            switchMap(() =>
                this.spacexService.getPastLaunches().pipe(
                    map(launches => loadLaunchesSuccess({ launches })),
                    catchError(() => of(loadLaunchesFailure({ error: 'Failed to load launches' })))
                )
            )
        )
    );

    getLaunchById$ = createEffect(() =>
        this.actions$.pipe(
            ofType(getLaunchById),
            switchMap(action =>
                this.spacexService.getLaunchById(action.id).pipe(
                    map(launch => getLaunchByIdSuccess({ launch })),
                    catchError(() => of(getLaunchByIdFailure({ error: 'Failed to load launch' })))
                )
            )
        )
    );
}