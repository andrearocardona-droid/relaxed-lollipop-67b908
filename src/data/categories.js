
/**
 * Definición de las categorías y artistas principales de Kodigo Music.
 */
export const MUSIC_CATEGORIES = [
  {
    id: 'neoclasica',
    name: 'Neoclásica Instrumental',
    shortName: 'Neoclásica',
    eyebrow: 'Dominio Público · Audio Real',
    tagline: 'Piano, violín y atmósferas instrumentales para estudiar y relajarse',
    bio: 'Selección curada de obras maestras de piano y violín interpretadas bajo dominio público o licencias abiertas, ideal para concentrarse, estudiar o desconectar sin distracciones.',
    highlights: ['Piano', 'Violín', 'Relajante', 'Estudiar y concentrarse', 'Compositores'],
    imageUrl: '/covers/artist-neoclasica.svg',
    fallbackImage: '/covers/artist-neoclasica.svg',
    officialEmbedUrl: '',
    officialProfileUrl: '',
  },
  {
    id: 'fonseca',
    name: 'Fonseca',
    shortName: 'Fonseca',
    eyebrow: 'Artista Destacado · Colombia',
    tagline: 'Tropipop, vallenato contemporáneo y romanticismo latino',
    bio: 'Juan Fernando Fonseca es un cantautor colombiano ganador de múltiples premios Latin Grammy. Su estilo fusiona pop latino, acordeón vallenato y ritmos del Caribe con letras cálidas y festivas.',
    highlights: ['Tropipop', 'Pop Latino', 'Vallenato Fusión', 'Colombia'],
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fonseca_Fever.jpg?width=600',
    fallbackImage: '/covers/artist-fonseca.svg',
    officialEmbedUrl:
      'https://open.spotify.com/embed/artist/53KTldaJ8tHSkYU3nigfwP?utm_source=generator&theme=0',
    officialProfileUrl: 'https://open.spotify.com/artist/53KTldaJ8tHSkYU3nigfwP',
  },
  {
    id: 'camilo',
    name: 'Camilo',
    shortName: 'Camilo',
    eyebrow: 'Artista Destacado · Colombia',
    tagline: 'Pop acústico, cumbia pop y energía luminosa',
    bio: 'Camilo Echeverry es un cantante, compositor y multiinstrumentista colombiano reconocido por su sello cercano, arreglos de guitarra y ukelele, y éxitos globales del pop latino contemporáneo.',
    highlights: ['Pop Latino', 'Acústico', 'Cumbia Pop', 'La Tribu'],
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Camilo_in_2019.jpg?width=600',
    fallbackImage: '/covers/artist-camilo.svg',
    officialEmbedUrl:
      'https://open.spotify.com/embed/artist/28gNT5KBp7IjEOQoevXf9N?utm_source=generator&theme=0',
    officialProfileUrl: 'https://open.spotify.com/artist/28gNT5KBp7IjEOQoevXf9N',
  },
  {
    id: 'shakira',
    name: 'Shakira',
    shortName: 'Shakira',
    eyebrow: 'Artista Destacada · Colombia',
    tagline: 'Pop latino, rock y ritmos internacionales',
    bio: 'Shakira es una cantante, compositora y artista colombiana reconocida internacionalmente por su fusión de pop latino, rock y ritmos globales.',
    highlights: ['Pop Latino', 'Pop Rock', 'Dance', 'Colombia'],
    imageUrl: 'https://res.cloudinary.com/jp6u9ucx/image/upload/v1796964928/97f89272-76cf-457a-9809-c2893e8eba19.png',
    fallbackImage: '  ',
    officialEmbedUrl: '',
    officialProfileUrl: 'https://open.spotify.com/search/Shakira',
  },
  {
    id: 'maia',
    name: 'Maia',
    shortName: 'Maia',
    eyebrow: 'Artista Destacada · Colombia',
    tagline: 'Pop latino, soul y sonidos contemporáneos',
    bio: 'Maia es una cantante y compositora colombiana reconocida por su estilo que combina pop latino, soul y ritmos tropicales.',
    highlights: ['Pop Latino', 'Soul', 'Tropical', 'Colombia'],
    imageUrl: '/covers/artist-maia.svg',
    fallbackImage: 'https://res.cloudinary.com/jp6u9ucx/image/upload/v1796965285/3ce7ed5f-5758-45f4-a679-57184477e725.png',
    officialEmbedUrl: '',
    officialProfileUrl: 'https://open.spotify.com/search/Maia',
  },

  {
    id: 'tommy-torres',
    name: 'Tommy Torres',
    shortName: 'Tommy Torres',
    eyebrow: 'Artista Destacado · Puerto Rico',
    tagline: 'Baladas pop, narrativa romántica y producción de autor',
    bio: 'Tommy Torres es un cantautor, músico y productor puertorriqueño galardonado en los Latin Grammy. Reconocido por letras íntimas y arreglos de pop latino contemporáneo en discos como Tommy Torres, Tarde o temprano y 12 Historias.',
    highlights: ['Pop Latino', 'Balada', 'Cantautor', 'Puerto Rico'],
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tommy_Torres_on_Acceso_Total.jpg?width=600',
    fallbackImage: '/covers/artist-tommy-torres.svg',
    officialEmbedUrl:
      'https://open.spotify.com/embed/artist/264nbMzGPSkDZqTY8nXwCG?utm_source=generator&theme=0',
    officialProfileUrl: 'https://open.spotify.com/artist/264nbMzGPSkDZqTY8nXwCG',
  },
  {
    id: 'morat',
    name: 'Morat',
    shortName: 'Morat',
    eyebrow: 'Banda Destacada · Colombia',
    tagline: 'Pop rock en español, folk acústico y coros vibrantes',
    bio: 'Morat es una banda colombiana formada en Bogotá, reconocida internacionalmente por combinar banjo, guitarras acústicas y armonías vocales en éxitos del pop rock latino.',
    highlights: ['Pop Folk', 'Pop Rock', 'Banda', 'Colombia'],
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Morat_logo_foto_nuevo.jpg?width=600',
    fallbackImage: '/covers/artist-morat.svg',
    officialEmbedUrl:
      'https://open.spotify.com/embed/artist/5C4PDR4LnhZTbVnKWXuDKD?utm_source=generator&theme=0',
    officialProfileUrl: 'https://open.spotify.com/artist/5C4PDR4LnhZTbVnKWXuDKD',
  },
];

export const NEOCLASSICAL_SUBFILTERS = [
  'Todos',
  'Piano',
  'Violín',
  'Relajante',
  'Estudiar',
  'Compositores',
];    
