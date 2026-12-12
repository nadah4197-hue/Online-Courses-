import { Component,HostListener } from '@angular/core';

@Component({
  selector: 'app-all-courses',
  templateUrl: './all-courses.component.html',
  styleUrl: './all-courses.component.css'
})
export class AllCoursesComponent {
  scrollToHeader(): void {
    const headerElement = document.getElementById('page-header');
    if (headerElement) {
      headerElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  

  private firstAnimationStarted = false;
  private secondAnimationStarted = false;
  isVisible1 = false;
  isVisible2 = false;
  isVisible3 = false;

  @HostListener('window:scroll', [])
  onScroll(): void {
    const scrollPosition = window.pageYOffset + window.innerHeight;
    const elementPosition = document.documentElement.scrollHeight - 3000; 

    if (!this.firstAnimationStarted && scrollPosition >= elementPosition) {
      this.firstAnimationStarted = true;
      this.showDivsInRotation();
    }
  }

  showDivsInRotation(): void {
    setTimeout(() => this.isVisible1 = true, 0);
    setTimeout(() => this.isVisible2 = true, 500); 
    setTimeout(() => this.isVisible3 = true, 1000);
  }

  isVisible11 = false;
  isVisible22 = false;
  isVisible33 = false;
  isVisible4 = false;
  isVisible5 = false;
  isVisible6 = false;

  @HostListener('window:scroll', [])
  onScroll2(): void {
    const scrollPosition = window.pageYOffset + window.innerHeight;
    const elementPosition = document.documentElement.scrollHeight - 2500; // Adjust for scroll triggering

    if (!this.secondAnimationStarted && scrollPosition >= elementPosition) {
      this.secondAnimationStarted = true;
      this.showDivsInRotation2();
    }
  }

  showDivsInRotation2(): void {
    setTimeout(() => this.isVisible11 = true, 0);
    setTimeout(() => this.isVisible22 = true, 500); // Appear after 0.5 second
    setTimeout(() => this.isVisible33 = true, 1000); // Appear after 1 second
    setTimeout(() => this.isVisible4 = true, 1500); // Appear after 1.5 seconds
    setTimeout(() => this.isVisible5 = true, 2000); // Appear after 2 seconds
    setTimeout(() => this.isVisible6 = true, 2500); // Appear after 2.5 seconds
  }
}