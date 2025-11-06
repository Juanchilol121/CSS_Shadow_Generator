# CSS Shadow Generator

This is a front-end utility built with React that allows designers and developers to visually create and fine-tune complex CSS box-shadow and text-shadow properties.

The application provides a "live-preview" (on either a box or sample text) that updates in real-time as the user manipulates a set of intuitive sliders.

## Core Features:

Real-Time Preview: Instantly see the shadow effects as you adjust parameters.

Dual-Mode Functionality: A dedicated toggle switches the generator between box-shadow and text-shadow modes.

Smart UI (Conditional Rendering): The "Spread" and "Inset" controls are automatically disabled when in text-shadow mode, as those properties do not apply.

Complete Control: Sliders are available for X-offset, Y-offset, Blur Radius, Spread Radius, and Opacity, in addition to a full-spectrum color picker.

"Copy to Clipboard" UX: The "Copy" button provides clean, non-disruptive visual feedback by changing its text to "Copied!" for 2 seconds, managed with the useEffect hook.

## Technologies Demonstrated:

React: Built as a modern single-page application.

React Hooks: useState for managing the state of all sliders and UI modes, and useEffect for handling the "copied" button's timed feedback.

JavaScript (ES6+): Logic for converting HEX color values to RGBA to properly apply the opacity slider.

CSS3: Advanced styling for a clean UI, including custom-styled range inputs.

## PROJECT BUILT BY JUAN MARCOS SANGIOVANNI