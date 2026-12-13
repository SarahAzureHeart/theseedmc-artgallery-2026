// Gallery updates
// Add new updates to the TOP of this list.
// Dates use YYYY-MM-DD format.

const galleryUpdates = [
  {
  date: "2026-12-12",
  title: "Added New Artists",
  type: "NEW",
  description: "Added LavishLemons, StillNotLydia, Susth Maparts"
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
