export default {
	caesarCipher: (text, shift, mode) => {
		if (
			shift === "" ||
			!Number.isInteger(Number(shift)) ||
			Number(shift) < 0 ||
			Number(shift) > 25
		) {
			return "Shift must be an integer between 0 and 25.";
		}

		const direction = mode === "decrypt" ? -1 : 1;
		const normalizedShift = Number(shift) * direction;

		return text.replace(/[a-z]/gi, (char) => {
			const base = char === char.toUpperCase() ? 65 : 97;

			return String.fromCharCode(
				((char.charCodeAt(0) - base + normalizedShift + 26) % 26) + base
			);
		});
	},

	encrypt: () => {
		return storeValue(
			"result",
			CipherFunctions.caesarCipher(
				Input1.text,
				Input2.text,
				"encrypt"
			)
		).then(() => storeValue("mode", "encrypt"));
	},

	decrypt: () => {
		return storeValue(
			"result",
			CipherFunctions.caesarCipher(
				Input1.text,
				Input2.text,
				"decrypt"
			)
		).then(() => storeValue("mode", "decrypt"));
	},

	bruteForce: () => {
		return storeValue(
			"bruteResults",
			Array.from({ length: 26 }, (_, shift) => ({
				shift,
				text: CipherFunctions.caesarCipher(
					Input1.text,
					shift,
					"decrypt"
				)
			}))
		).then(() => storeValue("mode", "brute"));
	},

	countCharacters: (text) => text.length,

	countWords: (text) =>
	text.trim().split(/\s+/).filter(Boolean).length
};
