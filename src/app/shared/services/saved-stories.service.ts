import { Injectable } from '@angular/core';

import { Story } from '../models/story';

const STORAGE_KEY = 'savedStories';

@Injectable({
  providedIn: 'root'
})
export class SavedStoriesService {
  stories: Story[] = [];

  private savedIds = new Set<number>();

  constructor() {
    this.stories = this.load();
    this.indexStories();
  }

  isSaved(id: number): boolean {
    return this.savedIds.has(id);
  }

  toggle(story: Story) {
    if (this.isSaved(story.id)) {
      this.remove(story.id);
    } else {
      this.stories = [story, ...this.stories];
      this.indexStories();
      this.persist();
    }
  }

  remove(id: number) {
    this.stories = this.stories.filter(story => story.id !== id);
    this.indexStories();
    this.persist();
  }

  private load(): Story[] {
    let raw: string;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return [];
    }

    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return (parsed as Story[]).filter(story => this.isRenderableStory(story));
    } catch (error) {
      return [];
    }
  }

  private isRenderableStory(story: Story): boolean {
    return !!story && typeof story.id === 'number' && typeof story.url === 'string' && typeof story.title === 'string';
  }

  private indexStories() {
    this.savedIds = new Set(this.stories.map(story => story.id));
  }

  private persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.stories));
    } catch (error) {
      // Storage unavailable or full: bookmarks stay in memory for this session.
    }
  }
}
