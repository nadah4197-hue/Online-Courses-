import { Component, OnInit, OnDestroy } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit, OnDestroy {
  private navigation?: Subscription;
  constructor(private router: Router) {}
  ngOnInit(): void {
    const update = () => {
      const paths = ['home', 'all-courses', 'about', 'team', 'pricing', 'contact'];
      const path = this.router.url.split(/[?#]/)[0].replace(/^\//, '');
      this.title = this.titles[Math.max(0, paths.indexOf(path))];
      this.menuOpen = false;
      this.menuToggle = 'd-none';
    };
    update();
    this.navigation = this.router.events.subscribe(event => { if (event instanceof NavigationEnd) update(); });
  }
  ngOnDestroy(): void { this.navigation?.unsubscribe(); }
  titles = [
    { page: 'Home', title: 'Online Education & Learning' },
    { page: 'All Courses', title: 'Explore Courses' },
    { page: 'About', title: 'About Us' },
    { page: 'Team', title: 'Team' },
    { page: 'Pricing', title: 'Choose The Right Plan' },
    { page: 'Contact', title: 'Contact us' },
  ];
  title = this.titles[0];
  setTitle(index: number) {
    this.title = this.titles[index];
  }
  menuToggle = 'd-none';
  menuOpen = false;
  showMenu() {
    if (this.menuOpen) {
      this.menuOpen = false;
      this.menuToggle = 'd-none';
    } else {
      this.menuOpen = true;
      this.menuToggle = '';
    }
  }
}
