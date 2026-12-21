import createLci from "./dist/lci.mjs";

export async function runLolcode(source, {
	print = console.log,
	printErr = console.error,
} = {}) {
	if (typeof source !== "string") {
		throw new TypeError("LOLCODE source must be a string.");
	}

	const lci = await createLci({
		noInitialRun: true,
		noExitRuntime: true,
		print,
		printErr,
	});

	lci.FS.writeFile("/program.lol", source, { encoding: "utf8" });
	return lci.callMain(["/program.lol"]);
}
