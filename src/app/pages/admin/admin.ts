import { Component } from '@angular/core';
import { Sidebar } from '../../layout/sidebar/sidebar';
import { RouterOutlet } from '@angular/router';
import { NavItem } from '../../components/nav-item/nav-item';

@Component({
  imports: [Sidebar, RouterOutlet, NavItem],
  selector: 'vira-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {}
