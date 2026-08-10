# Movies List Management Test Plan

## Application Overview

Test plan for managing a movies list in a web application, covering add, view, edit, delete, search, filter, validation, persistence, and sorting behaviors.

## Test Scenarios

### 1. Movies List Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add a new movie to the list

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Open the movies list page from a fresh application state
    - expect: Movies list page is visible
    - expect: Add movie form or button is present
  2. Enter valid movie details (title, genre, release year, rating)
    - expect: Input fields accept the values
  3. Submit the add movie form
    - expect: New movie appears in the movies list
    - expect: Movie details are displayed correctly
  4. Verify the list count is incremented
    - expect: Movies list count reflects the added movie

#### 1.2. View the movies list

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Navigate to the movies list page
    - expect: Movies list is displayed
  2. Inspect the first several list items
    - expect: Each movie shows title, genre, and status
    - expect: Page shows at least one movie or a valid empty-state message

#### 1.3. Edit an existing movie

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Select an existing movie from the list
    - expect: Movie is selectable
    - expect: Edit control is available
  2. Open the edit movie dialog or form
    - expect: Edit form is visible with existing movie details populated
  3. Change one or more movie fields and save
    - expect: Updated movie details appear in the list
    - expect: Old values are replaced with new values

#### 1.4. Delete a movie from the list

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Select a movie to remove
    - expect: Delete action is available for the selected movie
  2. Confirm deletion if prompted
    - expect: Movie is removed from the movies list
    - expect: List count is decremented appropriately

#### 1.5. Search movies by title

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Enter a movie title or partial text in the search field
    - expect: Search input accepts text
  2. Apply the search
    - expect: Only movies matching the search text are shown
    - expect: Nonmatching movies are hidden

#### 1.6. Filter movies by watched status

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Use the filter controls to show only watched movies
    - expect: Only watched movies are displayed
  2. Switch to show only unwatched movies
    - expect: Only unwatched movies are displayed

#### 1.7. Handle invalid movie input

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Attempt to add a movie with a missing required field
    - expect: A validation message is displayed
    - expect: Movie is not added to the list
  2. Attempt to add a movie with invalid year or rating
    - expect: A validation message is displayed
    - expect: Movie is not added to the list

#### 1.8. Prevent duplicate movie entries

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Add a movie that already exists in the list
    - expect: Duplicate movie warning or error is displayed
    - expect: No duplicate entry is added

#### 1.9. Persist movies after page reload

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Add one or more movies to the list
    - expect: Movies appear in the list
  2. Reload the page
    - expect: Previously added movies are still present in the list

#### 1.10. Sort movies by release date or title

**File:** `specs/movies-list-plan.md`

**Steps:**
  1. Apply sorting by release date ascending
    - expect: Movies are ordered by release date ascending
  2. Apply sorting by title alphabetically
    - expect: Movies are ordered by title alphabetically
