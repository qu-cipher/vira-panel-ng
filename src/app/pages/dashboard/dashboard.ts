import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../../layout/sidebar/sidebar';
import { NavItem } from '../../components/nav-item/nav-item';

@Component({
  imports: [Sidebar, RouterOutlet, NavItem],
  selector: 'vira-auth-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
