import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="app-container">
      <nav class="navbar">
        <div class="nav-content">
          <h1>🚀 Micro Frontend Tətbiqi</h1>
          <div class="nav-links">
            <a routerLink="/product" routerLinkActive="active" class="nav-link">
              <span class="icon">📦</span>
              Məhsullar
            </a>
            <a routerLink="/users" routerLinkActive="active" class="nav-link">
              <span class="icon">👥</span>
              İstifadəçilər
            </a>
            <a routerLink="/orders" routerLinkActive="active" class="nav-link">
              <span class="icon">📋</span>
              Sifarişlər
            </a>
             <a routerLink="/test" routerLinkActive="active" class="nav-link">
              <span class="icon">📋</span>
              Test
            </a>
          </div>
        </div>
      </nav>
      <main class="content">
        <router-outlet></router-outlet>
      </main>
      <footer class="footer">
        <p>Angular 20 + Module Federation | Micro Frontend Arxitekturası</p>
      </footer>
    </div>
  `,
  styles: [`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 0;
      color: white;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .nav-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    .navbar h1 {
      margin: 0 0 20px 0;
      font-size: 28px;
      font-weight: 700;
    }
    .nav-links {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }
    .nav-link {
      color: white;
      text-decoration: none;
      padding: 12px 20px;
      border-radius: 8px;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      background: rgba(255,255,255,0.1);
    }
    .nav-link:hover {
      background: rgba(255,255,255,0.2);
      transform: translateY(-2px);
    }
    .nav-link.active {
      background: rgba(255,255,255,0.25);
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .icon {
      font-size: 20px;
    }
    .content {
      flex: 1;
    }
    .footer {
      background: #2c3e50;
      color: white;
      text-align: center;
      padding: 20px;
      font-size: 14px;
    }
  `]
})
export class App {
  title = 'shell-app';
}