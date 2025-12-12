import { Injectable } from '@angular/core';
import { Auth, user, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user$: Observable<any>;
  currentUser$: Observable<User | null>;

  constructor(private auth: Auth) {
    this.user$ = user(this.auth as any);
    this.currentUser$ = this.user$.pipe(
      map(firebaseUser => {
        if (firebaseUser) {
          return {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName
          };
        }
        return null;
      })
    );
  }

  get currentUserValue(): User | null {
    return null;
  }

  login(email: string, password: string): Promise<any> {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  register(email: string, password: string): Promise<any> {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  logout(): Promise<void> {
    return signOut(this.auth);
  }

  isLoggedIn(): Observable<boolean> {
    return this.user$.pipe(
      map(user => !!user)
    );
  }

  getCurrentUserId(): Observable<string | null> {
    return this.user$.pipe(
      map(user => user ? user.uid : null)
    );
  }
} 