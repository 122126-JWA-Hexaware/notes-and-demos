import { HttpClient } from '@angular/common/http';
import { inject, resourceFromSnapshots, Service } from '@angular/core';
import { LoginResponse } from '../models/recipe';
import { tap } from 'rxjs';


/*
This class will be responsible for sending an HTTP request to our server to log in
We haven't built the server yet, but it's going to run on localhost:8080 (for now) and
we'll have the associated login endpoint that we want to hit

Things we need: HttpClient -> Object in Angular that allows you to send various http requests
It returns the response an an OBSERVABLE. Observables will need to be subscribed to, to actually run
*/
@Service()
export class AuthService {

    // If we want to use the HttpClient we need to inject this
    private readonly http = inject(HttpClient)
    private readonly url = "http://localhost:8080/api/auth/login" // Login endpoint (need to build on backend)

    // Let's create a login method
    login(username: string, password: string) {
        return this.http.post<LoginResponse>(this.url, {username, password}).pipe(
            // .pipe will give us access to a sequential method after a response has been retrieved
            // tap will allow us to save the result without changing it
            tap((response) => {
                // We will store the information from the response in localstorage
                // Localstorage is browser storage for small simple things, tokens and usernames are good examples
                localStorage.setItem('token', response.token)
                localStorage.setItem('username', response.username)
            })
        )
    }

    // In the event of a page refresh I want to get the existing token to prevent any breakage
    get token(): string | null {
        return localStorage.getItem('token')
    }

}
