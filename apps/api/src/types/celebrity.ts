export interface Celebrity {
  wikidataId: string;
  name: string;
  dateOfBirth: string;
  occupations: string[];
  countryOfCitizenship: string;
  image?: string;
}