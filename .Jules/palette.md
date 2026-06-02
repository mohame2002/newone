# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-06-02 - [Initial Discovery]
**Learning:** The application uses a custom cursor which can sometimes hide the native focus indicators, making keyboard navigation harder to track visually if not properly handled. Also, many interactive elements (like the mobile menu toggle) lack ARIA labels, which is a common accessibility gap in custom-built components.
**Action:** Always ensure custom UI components have appropriate ARIA labels and that focus states are clearly visible, especially when custom cursors are involved.
