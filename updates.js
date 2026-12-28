// Gallery updates
// Add new updates to the TOP of this list.
// Dates use YYYY-MM-DD format.

const galleryUpdates = [
  {
    date: "2026-12-27",
    title: "Added New Artist",
    type: "NEW",
    description:
      "Added Thor_Jacob9999."
  },
  {
  date: "2026-12-12",
  title: "Added New Artists",
  type: "NEW",
  description: "Added LavishLemons, StillNotLydia, and Susth"
  },
  {
    date: "2026-12-12",
    title: "Category Sidebar Created",
    type: "UPDATE",
    description:
      "The category filters have been reorganized into expandable groups in a dedicated sidebar."
  }
];

// Keep updates newest-first automatically, even if entries are added out of order.
galleryUpdates.sort((a, b) => new Date(b.date) - new Date(a.date));
