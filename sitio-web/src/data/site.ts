// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — start here.
//  These details are used in several places on the page.
// ─────────────────────────────────────────────────────────────

export const site = {
  /** Your name: header, hero photo caption and footer. */
  name: 'Marta',
  role: 'Asistente virtual',

  /** Your logo, next to your name in the header (a file in `public`).
   *  Leave empty to show only your name. */
  logo: '/logo.svg',

  /** Browser tab title and the description search engines show. */
  title: 'Marta · Asistente virtual',
  description:
    'Asistente virtual para emprendedores digitales y startups: correo, agenda, gestión y automatizaciones con IA.',

  /** Contact details. */
  email: 'martascript@outlook.com',
  /** Booking link for the main contact button (e.g. a Calendly link).
   *  Leave empty and the button opens an email to you instead. */
  bookingUrl: '',
  /** Instagram: your profile link and the name shown on the button.
   *  Leave both empty to hide Instagram. */
  instagramUrl: 'https://www.instagram.com/martafernandezav/',
  instagramHandle: '@martafernandezav',
  /** Leave any of these empty to hide that link. */
  linkedinUrl: 'https://www.linkedin.com/in/martafergyav/',
  imdbUrl: 'https://www.imdb.com/es/name/nm8049055/',

  /** Photos: upload the files into the `public` folder and write their
   *  name with a slash in front, e.g. '/tu-foto.jpg'.
   *  Leave empty to show the placeholder.
   *  The "Alt" lines describe each photo for people who can't see it. */
  photo: '/marta.jpg',
  photoAlt: 'Marta sonriendo en un parque',
  setPhoto: '/rodaje.jpg',
  setPhotoAlt: 'Marta en un rodaje, con una tablet en la mano',

  /** "Producciones destacadas" in the About section.
   *  `where` is the channel or platform; leave it empty to show only the title. */
  productions: [
    { title: 'Machos Alfa', where: 'Netflix' },
    { title: 'La promesa', where: 'TVE' },
    { title: 'La que se avecina', where: '' },
  ],

  /** Adobe Fonts: paste the address from your web project's embed code,
   *  e.g. 'https://use.typekit.net/abc1234.css', then use the font's
   *  name in src/styles/tokens.css. */
  adobeFontsUrl: '',
};
