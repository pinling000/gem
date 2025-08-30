import { Routes } from '@angular/router';
import { Vlog } from './pages/vlog/vlog';
import { Intro } from './pages/intro/intro';
import { Album } from './pages/album/album';
import { Charity } from './pages/charity/charity';
import { Home } from './pages/home/home';
import { Mv } from './pages/mv/mv';
import { Single } from './pages/single/single';
import { Tour } from './pages/tour/tour';
import { FanClub } from './pages/fanClub/fanClub';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'albums', component: Album },
    { path: 'singles', component: Single },
    { path: 'mvs', component: Mv },
    { path: 'tours', component: Tour },
    { path: 'charity', component: Charity },
    { path: 'fanclub', component: FanClub },
    { path: 'vlogs', component: Vlog },
    { path: 'intro', component: Intro },
    { path: '**', redirectTo: '' },
];
