export const photographer = {
  name: "Qixiong Zhang",
  email: "unbregg@gmail.com",
  introduction:
    "I’m Qixiong, a photographer drawn to people, open landscapes, and the small details that make a place feel like itself.",
  approach:
    "I work with natural light and an unhurried eye. Whether it’s a portrait or a place far from home, I look for the moment that feels honest — a gesture, a quiet corner, a change in the light.",
}

export const photographs = [
  {
    src: "/images/work-01.jpg",
    title: "Somewhere, slowly",
    category: "Landscape",
    note: "Open spaces & afternoon light",
    alt: "An empty winding road through red rock formations",
    width: 1400,
    height: 2100,
  },
  {
    src: "/images/work-02.jpg",
    title: "A moment of stillness",
    category: "Portrait",
    note: "Faces & familiar gestures",
    alt: "Natural light portrait of a man looking toward the camera",
    width: 1400,
    height: 2100,
  },
  {
    src: "/images/work-03.jpg",
    title: "Into the green",
    category: "Landscape",
    note: "A study in light & shade",
    alt: "Tall forest trees with sunlight filtering through green leaves",
    width: 1400,
    height: 932,
  },
  {
    src: "/images/work-04.jpg",
    title: "When the world goes quiet",
    category: "After dark",
    note: "The hours between day & night",
    alt: "A quiet city street at night with tram rails and blue and violet lights",
    width: 1400,
    height: 933,
  },
] as const

// Illustrative packages only. Confirm actual rates and deliverables before publishing.
export const packages = [
  {
    name: "Portrait session",
    description: "Time to settle in and be yourself.",
    duration: "1 hour",
    includes: "10 edited photographs",
    price: "¥800",
    subject: "Portrait session inquiry",
  },
  {
    name: "A shared story",
    description: "For two people and the moments between.",
    duration: "2 hours",
    includes: "25 edited photographs",
    price: "¥1,600",
    subject: "Couple session inquiry",
  },
  {
    name: "Editorial & projects",
    description: "People, places, and stories with a purpose.",
    duration: "By arrangement",
    includes: "A tailored brief & image selection",
    price: "Let’s talk",
    subject: "Editorial project inquiry",
  },
]
