import type { Celebrity } from "../types/celebrity";

export class WikidataService {
  async getCelebrity(qid: string): Promise<Celebrity> {
    const url = `https://www.wikidata.org/wiki/Special:EntityData/${qid}.json`;

    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "NumerologySearchEngine/1.0 (Learning Project; contact: your-email@example.com)",
        Accept: "application/json",
      },
    });
    if (response.status === 429) {
      throw new Error(
        "Wikidata rate limit exceeded. Please wait a minute before trying again.",
      );
    }
    if (!response.ok) {
      throw new Error(`Failed to fetch celebrity: ${response.status}`);
    }

    const data = await response.json();
    const entity = data.entities[qid];
    const name = entity.labels.en.value;
    const dateOfBirth = entity.claims.P569[0].mainsnak.datavalue.value.time;
   
    console.log("NAME:", name);
    console.log("DOB:", dateOfBirth);
    
    throw new Error("Not implemented yet");
  }
}
