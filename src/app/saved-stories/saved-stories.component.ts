import { Component, OnInit } from '@angular/core';

import { SavedStoriesService } from '../shared/services/saved-stories.service';
import { Story } from '../shared/models/story';

@Component({
  selector: 'app-saved-stories',
  templateUrl: './saved-stories.component.html',
  styleUrls: ['./saved-stories.component.scss']
})
export class SavedStoriesComponent implements OnInit {
  constructor(private _savedStoriesService: SavedStoriesService) { }

  ngOnInit() {
    window.scrollTo(0, 0);
  }

  get items(): Story[] {
    return this._savedStoriesService.stories;
  }
}
