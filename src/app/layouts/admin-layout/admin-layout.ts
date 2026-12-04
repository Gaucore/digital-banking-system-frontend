import { Component } from '@angular/core';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [Sidebar, Navbar, RouterOutlet, Footer],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
  standalone: true
})
export class AdminLayout {

}
