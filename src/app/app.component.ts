import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule,RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    window.addEventListener('cartUpdated',(event:any)=>{
      console.log('logging in app component',event?.['detail']);
    })
  }
  title = 'shell';
  router  = inject(Router)
  nevigateToHome(){
    this.router.navigateByUrl('/home');
  }

}
