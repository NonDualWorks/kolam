// Everforest is a green, paper-friendly code palette that sits well on kolam paper.
// (Plain function instead of defineShikiSetup so the theme needs no extra imports.)
export default function setupShiki() {
  return {
    themes: {
      light: 'everforest-light',
      dark: 'everforest-dark',
    },
  }
}
