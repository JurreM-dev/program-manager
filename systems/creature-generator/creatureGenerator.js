import { runLolcode } from '../../libraries/lci/index.js';

export class creatureGenerator {
    async catGenerator() {
        let catCode = await fetch('./CATS.lol');
        catCode = await catCode.text();
        console.log(catCode);
        console.log(typeof catCode);
        runLolcode(catCode);
    }
}