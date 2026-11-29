// Splits the full name into the parts the short name keeps and the parts it drops,
// so the header can print the name once and hide the dropped parts on small screens.
// splitName('José Luis Cruz Balderas, CFA', 'Luis Cruz, CFA') gives
// "José " (dropped), "Luis Cruz" (kept), " Balderas" (dropped), ", CFA" (kept).

export interface NamePart {
  text: string;
  inShortName: boolean;
}

// Words and the separators between them, in order.
const tokens = (text: string) => text.match(/\p{L}+|\P{L}+/gu) ?? [];

export function splitName(name: string, shortName: string): NamePart[] {
  const shortTokens = tokens(shortName);
  const parts: NamePart[] = [];
  let matched = 0;

  for (const token of tokens(name)) {
    const inShortName = token === shortTokens[matched];
    if (inShortName) matched += 1;

    const last = parts.at(-1);
    if (last?.inShortName === inShortName) last.text += token;
    else parts.push({ text: token, inShortName });
  }

  if (matched < shortTokens.length) {
    throw new Error(`The short name "${shortName}" is not contained, in order, in "${name}".`);
  }

  return parts;
}
