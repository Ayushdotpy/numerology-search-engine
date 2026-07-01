import { WikidataService } from "./services/wikidata.service";

async function main() {
  const wikidata = new WikidataService();

  await wikidata.getCelebrity("Q9535");
}

main().catch((error) => {
  console.error(error);
});