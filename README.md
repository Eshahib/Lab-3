# Web Development Project 3 - Terminal Command Flashcards

Submitted by: **Your Name Here**

This web app: **A flashcard study app that helps users practice basic terminal commands. Users can type a guess before seeing the answer, check if their guess is correct, move forward and backward through the cards, shuffle the cards, and track their correct-answer streak.**

Time spent: **X** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The user can enter their guess into an input box *before* seeing the flipside of the card**
  - Application features a clearly labeled input box with a submit button where users can type in a guess
  - Clicking on the submit button with an **incorrect** answer shows visual feedback that it is wrong 
  - Clicking on the submit button with a **correct** answer shows visual feedback that it is correct

- [x] **The user can navigate through an ordered list of cards**
  - A forward/next button displayed on the card navigates to the next card in a set sequence when clicked
  - A previous/back button displayed on the card returns to the previous card in the set sequence when clicked
  - Both the next and back buttons have a visual indication when the user is at the beginning or end of the list and do not allow wrap-around navigation

The following **optional** features are implemented:

- [x] Users can use a shuffle button to randomize the order of the cards
  - Cards remain in the same sequence unless the shuffle button is clicked 
  - Cards change to a random sequence once the shuffle button is clicked

- [x] A user’s answer may be counted as correct even when it is slightly different from the target answer
  - Answers are considered correct even if there are uppercase or lowercase differences
  - Answers are checked in a more flexible way so the user does not have to type the answer perfectly

- [x] A counter displays the user’s current and longest streak of correct responses
  - The current counter increments when a user guesses an answer correctly
  - The current counter resets to 0 when a user guesses an answer incorrectly
  - A separate counter tracks the longest streak and updates when the current streak becomes higher

- [ ] A user can mark a card that they have mastered and have it removed from the pool of displayed cards
  - The user can mark a card to indicate that it has been mastered
  - Mastered cards are removed from the pool of displayed cards and added to a list of mastered cards

The following **additional** features are implemented:

* [x] The app gives visual feedback after each guess so the user knows if they were right or wrong.
* [x] The app resets the input box and feedback when the user moves to a new card.
* [x] The card can still be clicked to flip and reveal the answer.
* [x] The app has responsive styling so it can work better on smaller screens.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with **Kap**

## Notes

One challenge I had while building this app was keeping track of multiple state variables at the same time. I had to make sure the current card, the user's guess, the feedback message, and the streak counters all updated correctly. Another challenge was making sure the previous and next buttons did not wrap around when the user reached the beginning or end of the card list. I also had to make sure the input and feedback reset whenever the user moved to a different card so the app would feel clean and easy to use.

## License

    Copyright 2026 Your Name Here

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
