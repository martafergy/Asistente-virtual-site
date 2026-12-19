// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — start here.
//  These details are used in several places on the page.
// ─────────────────────────────────────────────────────────────

export const site = {
  /** Your name: header, hero photo caption and footer. */
  name: '[Tu nombre]',
  role: 'Asistente virtual',

  /** Browser tab title and the description search engines show. */
  title: '[Tu nombre] · Asistente virtual',
  description:
    'Asistente virtual para emprendedores digitales y startups: correo, agenda, gestión y automatizaciones con IA.',

  /** Contact details. */
  email: 'tu@email.com',
  /** Booking link for the main contact button (e.g. a Calendly link).
   *  Leave empty and the button opens an email to you instead. */
  bookingUrl: '',
  linkedinUrl: '',

  /** Photos: upload the files into the `public` folder and write their
   *  name with a slash in front, e.g. '/tu-foto.jpg'.
   *  Leave empty to show the placeholder. */
  photo: '',
  setPhoto: '',

  /** "Producciones destacadas" in the About section. */
  productions: [
    '[Título de la producción]',
    '[Título de la producción]',
    '[Título de la producción]',
  ],

  /** Adobe Fonts: paste the address from your web project's embed code,
   *  e.g. 'https://use.typekit.net/abc1234.css', then use the font's
   *  name in src/styles/tokens.css. */
  adobeFontsUrl: '',
};
