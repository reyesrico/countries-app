/*
  capital:  ['Tehran']
  flags: {
    png: 'https://flagcdn.com/w320/ir.png',
    svg: 'https://flagcdn.com/ir.svg',
    alt: 'The flag of Iran is composed of three equal horizo… the green band and the top edge of the red band.'
    }
  name: {
    common: 'Iran',
    official: 'Islamic Republic of Iran',
    nativeName: {…}
  }
  population: 85961000
*/

type Country = {
  capital: string[];
  flags: {
    png: string;
    svg: string;
    alt: string;
  }
  name: {
    common: string;
    official: string;
    nativeName: {
      [key: string]: {
        official: string;
        common: string;
      }
    }
  }
  population: number;
}

export type { Country };