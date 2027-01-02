
export const TempPage = {
  "pitch": {
    "path": "/pitch",
    "label": "Dragon's Den",
    "expiry": new Date("2026-12-31T23:59:59-05:00"), // Expires after 2026 Dec 31 EST (UTC-5)
  },
}

/**
 * Returns the component if the current date is before the expiry date, otherwise returns null.
 * @param component - The React component to conditionally render
 * @param expiry - The date after which the component should not be rendered
 * @returns The component or null
 */
export const TempComponent = (component: React.ReactNode, expiry: Date) => {
  const now = new Date();
  if (now <= expiry) {
    return component;
  } else {
    return null;
  }
}
