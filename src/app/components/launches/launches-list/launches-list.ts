import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { LaunchState } from '../../../state/launch.reducer';
import { Store } from '@ngrx/store';
import { loadLaunches } from '../../../state/launch.actions';
import { selectAllLaunches } from '../../../state/launch.selectors';
import { Router } from '@angular/router';


@Component({
  selector: 'app-launches-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatIconModule, MatChipsModule, MatButtonModule],
  templateUrl: './launches-list.html'
})
export class LaunchesListComponent implements OnInit {
  allLaunches: any[] = [];
  filteredLaunches: any[] = [];
  searchTerm: string = '';
  
  private sub = new Subscription(); 

  constructor(
    private store: Store<LaunchState>, 
    private router: Router) {}


  ngOnInit(): void {
    this.store.dispatch(loadLaunches());
    this.loadLaunches();
  }

  loadLaunches() {
    this.sub.add(this.store.select(selectAllLaunches).subscribe(data => {
      this.allLaunches = data;
      this.filteredLaunches = data;
    }));
  }

  onSearchChange() {    
    this.filteredLaunches = this.allLaunches.filter(launch => 
      launch.name.includes(this.searchTerm)
    );
  }

  goToLaunchDetail(launchId: string) {
    this.router.navigate(['/launch', launchId]);
  }

}