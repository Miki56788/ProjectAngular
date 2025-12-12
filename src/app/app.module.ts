import { NgModule, importProvidersFrom } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { HttpClientModule } from '@angular/common/http';
import { firebaseConfig } from '../environments/firebase.config';

import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/shared/header/header.component';
import { GenreListComponent } from './components/genres/genre-list/genre-list.component';
import { ArtistListComponent } from './components/artists/artist-list/artist-list.component';
import { TrackListComponent } from './components/tracks/track-list/track-list.component';
import { PlaylistListComponent } from './components/playlists/playlist-list/playlist-list.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { MyShowcaseComponent } from './components/my-feature/my-showcase/my-showcase.component';
import { MyFavoritesPageComponent } from './components/my-feature/my-favorites-page/my-favorites-page.component';
import { MyCartPageComponent } from './components/my-feature/my-cart-page/my-cart-page.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    GenreListComponent,
    ArtistListComponent,
    TrackListComponent,
    PlaylistListComponent,
    LoginComponent,
    RegisterComponent,
    MyShowcaseComponent,
    MyFavoritesPageComponent,
    MyCartPageComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    importProvidersFrom(
      provideFirebaseApp(() => initializeApp(firebaseConfig)),
      provideAuth(() => getAuth()),
      provideFirestore(() => getFirestore())
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { } 