import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Ttaal } from './ttaal/ttaal';

@Component({
  imports: [RouterOutlet, Header, Footer, Navbar, Home, Ttaal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('about-me-angular');
}
