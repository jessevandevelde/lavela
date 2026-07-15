import aboutTeamImage from "../assets/about-team.png";
import gallery1Image from "../assets/gallery-1-D71BUilt.jpg";
import gallery2Image from "../assets/gallery-2-CN59af5D.jpg";
import gallery3Image from "../assets/gallery-3-9ujvhBnN.jpg";
import gallery6Image from "../assets/gallery-6-FckjgHNw.jpg";
import gallery7Image from "../assets/gallery-7-ClMnlyvc.jpg";
import gallery8Image from "../assets/gallery-8-4aEJLlgI.jpg";
import gallery9Image from "../assets/gallery-9-BcKApWCo.jpg";
import gallery10Image from "../assets/gallery-10-DsYpi71Z.jpg";
import gallery11Image from "../assets/gallery-11-CbsuPJq4.jpg";
import heroImage from "../assets/hero-BbpXimrl.jpg";
import menuDessertImage from "../assets/menu-dessert-BZn3KnNb.jpg";
import menuMeatImage from "../assets/menu-meat-BlGGZq2n.jpg";
import menuTapasImage from "../assets/menu-tapas-B93Y6qgq.jpg";
import menuWineImage from "../assets/menu-wine-CpTKljLs.jpg";

export const images = {
  aboutTeam: aboutTeamImage,
  hero: heroImage
};

export const restaurant = {
  name: "LA VELA",
  subtitle: "Bar Restaurante",
  locationShort: "Roses · Santa Margarita · Costa Brava",
  phone: "+34 972 00 00 00",
  phoneHref: "tel:+34972000000",
  whatsappHref: "https://wa.me/34972000000",
  email: "hola@lavelaroses.com",
  emailHref: "mailto:hola@lavelaroses.com",
  addressLines: ["Av. de la Costa Brava", "Santa Margarita, 17480", "Roses, Girona · Spain"]
};

export const navItems = ["Home", "About", "Menu", "Gallery", "Reviews", "Contact"];

export const storyCards = [
  ["Local", "Catch of the day"],
  ["Terrace", "Sea-view seating"],
  ["Dutch-Spanish", "Owner-run"]
];

export const menuItems = [
  {
    title: "Tapas",
    text: "Small plates, big flavour - from patatas bravas to jamon iberico.",
    image: menuTapasImage
  },
  {
    title: "Fish",
    text: "Fresh Mediterranean catch grilled to perfection.",
    image: null
  },
  {
    title: "Meat",
    text: "Chargrilled steaks and slow-cooked Iberian classics.",
    image: menuMeatImage
  },
  {
    title: "Desserts",
    text: "Crema catalana, tarta de queso and seasonal fruits.",
    image: menuDessertImage
  },
  {
    title: "Wines",
    text: "A curated cellar of Catalan and Spanish estates.",
    image: menuWineImage,
    wide: true
  }
];

export const galleryImages = [
  [gallery1Image, "Grilled steak with fries and salad", "row-span-2"],
  [gallery2Image, "Meatballs in rich tomato sauce", ""],
  [gallery3Image, "Dessert served with cream", ""],
  [gallery6Image, "Fresh seafood platter", "row-span-2"],
  [gallery7Image, "Restaurant terrace and street view", "col-span-2"],
  [gallery8Image, "Mediterranean dish close-up", ""],
  [gallery9Image, "La Vela dining room", ""],
  [gallery10Image, "Wine and tapas", ""],
  [gallery11Image, "Finished dessert plate", ""]
];

export const openingHours = [
  ["Monday", "Closed", "text-destructive"],
  ["Tuesday - Thursday", "12:00 - 23:00", "text-secondary"],
  ["Friday - Saturday", "12:00 - 00:00", "text-secondary"],
  ["Sunday", "12:00 - 22:30", "text-secondary"]
];

export const reviews = [
  {
    quote: "One of our favourite stops on the Costa Brava. The paella is outstanding and the terrace at sunset is unbeatable.",
    name: "Sophie van Dijk",
    source: "Amsterdam, NL · via Google"
  }
];
