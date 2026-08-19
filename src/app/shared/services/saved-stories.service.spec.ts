import { TestBed } from '@angular/core/testing';

import { SavedStoriesService } from './saved-stories.service';
import { Story } from '../models/story';

const STORAGE_KEY = 'savedStories';

function makeStory(id: number): Story {
  const story = new Story();
  story.id = id;
  story.title = `Story ${id}`;
  story.url = `https://example.com/${id}`;
  return story;
}

function createService(): SavedStoriesService {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({});
  return TestBed.inject(SavedStoriesService);
}

describe('SavedStoriesService', () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
  });

  afterAll(() => {
    localStorage.removeItem(STORAGE_KEY);
  });

  it('starts empty when nothing is stored', () => {
    const service = createService();

    expect(service.stories).toEqual([]);
    expect(service.isSaved(1)).toBe(false);
  });

  it('saves a story on toggle', () => {
    const service = createService();

    service.toggle(makeStory(1));

    expect(service.isSaved(1)).toBe(true);
    expect(service.stories.length).toBe(1);
  });

  it('removes a story when toggled again', () => {
    const service = createService();
    const story = makeStory(1);

    service.toggle(story);
    service.toggle(story);

    expect(service.isSaved(1)).toBe(false);
    expect(service.stories).toEqual([]);
  });

  it('removes a story by id', () => {
    const service = createService();
    service.toggle(makeStory(1));
    service.toggle(makeStory(2));

    service.remove(1);

    expect(service.isSaved(1)).toBe(false);
    expect(service.stories.map(story => story.id)).toEqual([2]);
  });

  it('lists the most recently saved story first', () => {
    const service = createService();

    service.toggle(makeStory(1));
    service.toggle(makeStory(2));

    expect(service.stories.map(story => story.id)).toEqual([2, 1]);
  });

  it('restores saved stories from storage', () => {
    const service = createService();
    service.toggle(makeStory(7));

    const restored = createService();

    expect(restored.isSaved(7)).toBe(true);
    expect(restored.stories.map(story => story.id)).toEqual([7]);
  });

  it('falls back to an empty list when stored data is not valid JSON', () => {
    localStorage.setItem(STORAGE_KEY, 'not json');

    const service = createService();

    expect(service.stories).toEqual([]);
  });

  it('falls back to an empty list when stored data is not an array', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: 1 }));

    const service = createService();

    expect(service.stories).toEqual([]);
  });

  it('drops stored entries that cannot be rendered as a story', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([
      { title: 'no id', url: 'https://example.com/x' },
      null,
      makeStory(3)
    ]));

    const service = createService();

    expect(service.stories.map(story => story.id)).toEqual([3]);
  });

  it('keeps stored entries that have no url', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: 2, title: 'text post' }]));

    const service = createService();

    expect(service.stories.map(story => story.id)).toEqual([2]);
  });

  it('keeps bookmarks in memory when writing to storage fails', () => {
    const service = createService();
    spyOn(localStorage, 'setItem').and.throwError('QuotaExceededError');

    service.toggle(makeStory(9));

    expect(service.isSaved(9)).toBe(true);
  });
});
