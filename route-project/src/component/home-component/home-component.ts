import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home-component',
  standalone: true,   // ✅ REQUIRED
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {}