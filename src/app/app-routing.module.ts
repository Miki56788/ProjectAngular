import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { GenreListComponent } from './components/genres/genre-list/genre-list.component';
import { ArtistListComponent } from './components/artists/artist-list/artist-list.component';
import { TrackListComponent } from './components/tracks/track-list/track-list.component';
import { PlaylistListComponent } from './components/playlists/playlist-list/playlist-list.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { AuthGuard } from './guards/auth.guard';
import { MyShowcaseComponent } from './components/my-feature/my-showcase/my-showcase.component';
import { MyFavoritesPageComponent } from './components/my-feature/my-favorites-page/my-favorites-page.component';
import { MyCartPageComponent } from './components/my-feature/my-cart-page/my-cart-page.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'genres', component: GenreListComponent },
  { path: 'artists', component: ArtistListComponent },
  { path: 'tracks', component: TrackListComponent },
  { path: 'playlists', component: PlaylistListComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'my-showcase', component: MyShowcaseComponent },
  { path: 'my-favorites', component: MyFavoritesPageComponent },
  { path: 'my-cart', component: MyCartPageComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { } 