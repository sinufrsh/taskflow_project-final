import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
    selector: 'app-navbar',
    standalone: true,
    templateUrl: './navbar.html',
    styleUrl: './navbar.css'
})
export class Navbar {

    constructor(private router: Router) { }

    logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("email");

        this.router.navigateByUrl('/', { replaceUrl: true });
    }
}
