import { runLolcode } from '../../libraries/lci/index.js';

export class creatureGenerator {
    async catGenerator(print = console.log) {
        const response = await fetch(new URL('./CATS.lol', import.meta.url));
        if (!response.ok) {
            throw new Error(`Failed to load CATS.lol (${response.status} ${response.statusText}).`);
        }

        let catCode = await response.text();
        const seedCall = /I IZ STDLIB'Z MIX YR \d+ MKAY/;
        if (!seedCall.test(catCode)) {
            throw new Error('Fetched CATS.lol does not contain an STDLIB MIX seed call.');
        }

        const seed = Math.floor(Math.random() * 0x7fffffff);
        catCode = catCode.replace(seedCall, `I IZ STDLIB'Z MIX YR ${seed} MKAY`);
        return await runLolcode(catCode, {print});
    }
    async dogGenerator(print = console.log) {
        const response = await fetch(new URL('./DOGS.lol', import.meta.url));
        if (!response.ok) {
            throw new Error(`Failed to load DOGS.lol (${response.status} ${response.statusText}).`);
        }

        let catCode = await response.text();
        const seedCall = /I IZ STDLIB'Z MIX YR \d+ MKAY/;
        if (!seedCall.test(catCode)) {
            throw new Error('Fetched DOGS.lol does not contain an STDLIB MIX seed call.');
        }

        const seed = Math.floor(Math.random() * 0x7fffffff);
        catCode = catCode.replace(seedCall, `I IZ STDLIB'Z MIX YR ${seed} MKAY`);
        return await runLolcode(catCode, {print});
    }
}