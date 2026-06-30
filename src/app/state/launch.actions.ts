import { createAction, props } from '@ngrx/store';

export const loadLaunches = createAction('[Launch List] Load Launches');
export const loadLaunchesSuccess = createAction('[Launch List] Load Success', props<{ launches: any[] }>());
export const loadLaunchesFailure = createAction('[Launch List] Load Failure', props<{ error: any }>());
export const toggleFavoriteLaunch = createAction('[Launch List] Toggle Favorite', props<{ launchId: string }>());
export const getLaunchById = createAction('[Launch Detail] Get Launch By Id', props<{ id: string }>());
export const getLaunchByIdSuccess = createAction('[Launch Detail] Get Launch By Id Success', props<{ launch: any }>());
export const getLaunchByIdFailure = createAction('[Launch Detail] Get Launch By Id Failure', props<{ error: any }>());
