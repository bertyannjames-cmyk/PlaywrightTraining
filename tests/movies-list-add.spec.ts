// spec: specs/movies-list-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Movies List Management', () => {
  test('Add a new movie to the list', async ({ page }) => {
    const moviesListUrl = 'http://localhost:3000/movies';
    const movieTitle = 'The Matrix';
    const movieGenre = 'Science Fiction';
    const movieReleaseYear = '1999';
    const movieRating = '8.7';

    // 1. Open the movies list page from a fresh application state
    await page.goto(moviesListUrl);
    await expect(page.getByRole('heading', { name: /movies list/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /add movie/i })).toBeVisible();

    // Capture initial movie count to verify the list increment
    const movieItems = page.locator('li');
    const initialMovieCount = await movieItems.count();

    // 2. Enter valid movie details (title, genre, release year, rating)
    await page.getByLabel('Title').fill(movieTitle);
    await page.getByLabel('Genre').fill(movieGenre);
    await page.getByLabel('Release Year').fill(movieReleaseYear);
    await page.getByLabel('Rating').fill(movieRating);

    // 3. Submit the add movie form
    await page.getByRole('button', { name: /submit|save|add movie/i }).click();

    // Verify the movie appears in the list with correct details
    const addedMovieItem = page.locator('li', { hasText: movieTitle }).first();
    await expect(addedMovieItem).toBeVisible();
    await expect(addedMovieItem).toContainText(movieGenre);
    await expect(addedMovieItem).toContainText(movieReleaseYear);
    await expect(addedMovieItem).toContainText(movieRating);

    // 4. Verify the list count is incremented
    await expect(movieItems).toHaveCount(initialMovieCount + 1);
  });
});
