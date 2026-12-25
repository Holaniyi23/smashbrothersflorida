// Photography assets for Smash Brothers Florida redesign.
//
// NOTE: The images below are supporting/commercial food photography from
// Unsplash (unsplash.com). They are used as visual placeholders until the
// owner supplies official Smash Brothers photography. They are NOT presented
// as verified photographs of Smash Brothers' actual food, truck, team, or
// customers. Alt text describes the image content generically.
//
// Official business assets already downloaded into src/assets/:
//   logo.png, menu-2026.png, home-photo.jpg, press-release.png, about-photo.jpg

export const photos = {
  // Hero — large mouthwatering smash burger
  heroBurger:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80",

  // Signature menu items
  smashBurger:
    "https://images.unsplash.com/photo-1571054915168-d73c4960e2c9?auto=format&fit=crop&w=800&q=80",
  doubleBurger:
    "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80",
  swampBurger:
    "https://images.unsplash.com/photo-1528373213827-f02bc5f6d6f2?auto=format&fit=crop&w=800&q=80",

  // Sides
  loadedFries:
    "https://images.unsplash.com/photo-1573081040418-598877b9c32d?auto=format&fit=crop&w=800&q=80",
  tots:
    "https://images.unsplash.com/photo-1601051054647-0926b16826f8?auto=format&fit=crop&w=800&q=80",

  // Food experience / prep
  grillPatty:
    "https://images.unsplash.com/photo-1595884619317-7098ae53b120?auto=format&fit=crop&w=1200&q=80",
  meltedCheese:
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
  briocheBun:
    "https://images.unsplash.com/photo-1553427911-d84073ac5c54?auto=format&fit=crop&w=1200&q=80",

  // Catering / events
  eventTable:
    "https://images.unsplash.com/photo-1517248205483-62f49510eb72?auto=format&fit=crop&w=1200&q=80",
  foodTruck:
    "https://images.unsplash.com/photo-1553621042-7c84e653e5a5?auto=format&fit=crop&w=1200&q=80",

  // Gallery (varying proportions)
  gallery1:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  gallery2:
    "https://images.unsplash.com/photo-1571054915168-d73c4960e2c9?auto=format&fit=crop&w=900&q=80",
  gallery3:
    "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80",
  gallery4:
    "https://images.unsplash.com/photo-1573081040418-598877b9c32d?auto=format&fit=crop&w=900&q=80",
  gallery5:
    "https://images.unsplash.com/photo-1595884619317-7098ae53b120?auto=format&fit=crop&w=900&q=80",
  gallery6:
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",

  // About / team (placeholder until official supplied)
  teamPlaceholder:
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
} as const;

export type PhotoKey = keyof typeof photos;
