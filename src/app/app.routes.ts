import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { MenuComponent } from './features/menu/menu.component';
import { BoardComponent } from './features/board/board.component';
import { PodiumComponent } from './features/podium/podium.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'board', component: BoardComponent },
  { path: 'podium', component: PodiumComponent },
  { path: '**', redirectTo: '' }
];
