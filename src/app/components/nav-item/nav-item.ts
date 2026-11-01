import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'vira-nav-item',
  styleUrl: './nav-item.css',
  templateUrl: './nav-item.html',
})
export class NavItem {
  kind = input<'home' | 'plans' | 'wallet' | 'profile' | 'settings' | 'overview' | 'pricing' | 'users'>('home');
  text = input('overview');
  link = input.required<string>();
}
