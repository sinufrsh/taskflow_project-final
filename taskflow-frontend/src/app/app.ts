import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // ✅ SHOW NAVBAR ONLY IF TOKEN EXISTS
  isLoggedIn(): boolean {
    const token = localStorage.getItem("token");
    return !!token;
  }

}