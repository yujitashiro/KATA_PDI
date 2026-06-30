import { Component, OnInit } from "@angular/core";
import { LaunchState } from "../../../state/launch.reducer";
import { Store } from "@ngrx/store";
import { ActivatedRoute } from "@angular/router";
import { getLaunchById } from "../../../state/launch.actions";

@Component({
  selector: "app-launch-detail",
  imports: [],
  templateUrl: "./launch-detail.html",
  styleUrl: "./launch-detail.scss",
})
export class LaunchDetailComponent implements OnInit {

  constructor(
    private store: Store<LaunchState>,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const launchId = this.route.snapshot.paramMap.get('id');
    this.store.dispatch(getLaunchById({ id: launchId ? launchId : '' }));
  }

}
