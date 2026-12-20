// The search terms of the guide's other languages (the index of guide-core.ts stems Spanish and English only). Most
// of them inflect, German builds compounds, and Japanese and Chinese have no word spaces, so a term here is a piece of a
// word: two characters of Chinese, Japanese or Korean, five letters of the rest ("холодильнике" and "холодильник" share
// most of theirs). Pure (no `@/` imports) so `node --test` can load it.
import type { GuideExtraLang } from './guide-core.ts';

/** How people ask, not what about ("what do I do if…", "how long"): left out, or they would pick the card. */
const ASKING: Record<GuideExtraLang, string> = {
  ar: 'ماذا|كيف|متى|أين|كم|ما|هي|هو|هل|من|أفعل|أضع|يجب|أن|التي|الذي|عند|في|مع|على|عن|دون|بدون|هناك|يمكنني|حالة|أثناء',
  de: 'was|wie|wann|wo|wer|wohin|warum|welche|welcher|welches|ich|mich|mir|mein|meine|tun|soll|sollte|muss|kann|bei|ein|eine|einen|einem|einer|der|die|das|den|dem|des|in|im|auf|mit|ohne|für|zu|zum|zur|und|ist|sind|war|als|gehört|halten|mache|von|es|am|an|lange',
  fr: 'que|quoi|quel|quelle|quels|quelles|comment|quand|ou|où|qui|combien|est|ce|faire|faut|il|en|cas|de|des|du|la|le|les|un|une|mon|ma|mes|dans|pour|pendant|avec|sans|si|je|puis|se|sa|son|temps|mettre|sont|était|aux|au|par|sur|et|ne|pas|plus',
  hi: 'क्या|कैसे|कब|कहां|कहाँ|कौन|कितना|कितनी|कितने|करें|करूं|करूँ|रखें|को|के|की|का|में|से|पर|है|हैं|और|लिए|सा|सी|तो|न|होने|बिना|जाए|करना|चाहिए',
  ja: 'どうすればいいですか|すればいいですか|どうすれば|どうやって|どのくらい|どれくらい|どこに|どこ|どう|何を|何|いつ|誰|いいですか|ですか|ますか|ください|いい|するには|には|とは|したら|ときは|とき|場合|まず|方法|やり方|方は|する|です|ます',
  ko: '어떻게|무엇을|무엇|무슨|뭐라고|뭐예요|언제|어디|얼마나|어떤|누구인가요|해야|하나요|하려면|하면|되나요|인가요|할까요|하죠|해요|먼저|방법|있나요|나요|수',
  ru: 'что|как|где|куда|когда|какие|какой|какая|каких|сколько|кто|такое|такой|делать|можно|нужно|надо|если|ли|это|при|для|без|мне|мой|моего|с|собой|во|время|случай|случае',
  tr: 'ne|nasıl|neler|nerede|zaman|kim|hangi|kaç|yapmalıyım|yapılır|yapmalı|olmalı|konur|gerekir|mi|mı|mu|mü|bir|için|ve|ile|nedir|olan|sırasında',
  ur: 'کیا|کیسے|کب|کہاں|کون|کتنا|کتنی|کتنے|کریں|کروں|رکھیں|رکھوں|کو|کے|کی|کا|میں|سے|پر|ہے|ہیں|اور|بغیر|کرنا|چاہیے|تو',
  zh: '怎么办|怎么做|怎么样|怎么|怎样|如何|什么|哪些|哪里|哪种|多久|多少|应该|该做|可以|需要|的时候|时候|要|该|吗|呢|了|的|是|把|让|给|在|里',
};

const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;

/** Lowercase, without accents or Arabic vowel signs (Hindi's vowel signs stay: they are its vowels). */
const fold = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u064b-\u0655\u0670]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/ı/g, 'i');

const asking = new Map<GuideExtraLang, RegExp>();

function askingOf(lang: GuideExtraLang): RegExp {
  let re = asking.get(lang);
  if (!re) {
    // Korean, Japanese and Chinese attach these to the next word or have no spaces at all.
    const [before, after] = lang === 'ja' || lang === 'ko' || lang === 'zh' ? ['', ''] : ['(?<![\\p{L}\\p{M}])', '(?![\\p{L}\\p{M}])'];
    re = new RegExp(`${before}(?:${fold(ASKING[lang])})${after}`, 'gu');
    asking.set(lang, re);
  }
  return re;
}

function pieces(word: string, n: number): string[] {
  const c = [...word];
  return c.length <= n ? [word] : Array.from({ length: c.length - n + 1 }, (_, i) => c.slice(i, i + n).join(''));
}

/** The terms of `text` in `lang`, for a card or a question. */
export function extraTerms(text: string, lang: GuideExtraLang): string[] {
  const words = fold(text).replace(askingOf(lang), ' ').match(/[\p{L}\p{N}\p{M}]+/gu) ?? [];
  // A single character or letter says too little to pick a card by.
  return words.filter((w) => [...w].length > 1).flatMap((w) => (CJK.test(w) ? pieces(w, 2) : pieces(`_${w}`, 5)));
}
