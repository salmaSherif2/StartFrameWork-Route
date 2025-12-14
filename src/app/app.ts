import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Portfolio } from './portfolio/portfolio';
import { Notfound } from './notfound/notfound';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Footer,Navbar,Home,Portfolio,Notfound,Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolioAngular');
}
