import { runLolcode } from '../../libraries/lci/index.js';

export class creatureGenerator {
    async catGenerator() {
        let catCode = await fetch('./CATS.lol');
        catCode = await catCode.text();
        const seedCall = /I IZ STDLIB'Z MIX YR \d+ MKAY/;
        if (!seedCall.test(catCode)) {
            throw new Error('CATS.lol must contain an STDLIB MIX seed call.');
        }

        const seed = Math.floor(Math.random() * 0x7fffffff);
        catCode = catCode.replace(seedCall, `I IZ STDLIB'Z MIX YR ${seed} MKAY`);
        return await runLolcode(catCode);
    }
}