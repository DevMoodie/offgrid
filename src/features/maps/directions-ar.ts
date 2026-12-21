// Route directions in Arabic. Valhalla's own (ar-SA, 3.9.1) are two thirds English ("Turn اليمين onto…"), so the
// sentence is built here, like the Chinese one (directions-zh). A maneuver type we don't know keeps Valhalla's.
// Pure (no `@/` imports) so `node --test` can load it.
import type { DirectionsInput } from './directions-zh.ts';

const COMPASS = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
const ORDINALS = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];

/** Valhalla's maneuver types (proto DirectionsLeg.Maneuver.Type) → what to do. */
const ACTIONS: Record<number, string> = {
  4: 'لقد وصلت إلى وجهتك',
  5: 'لقد وصلت إلى وجهتك، وهي على اليمين',
  6: 'لقد وصلت إلى وجهتك، وهي على اليسار',
  8: 'تابع مستقيمًا',
  9: 'انعطف يمينًا قليلًا',
  10: 'انعطف يمينًا',
  11: 'انعطف يمينًا بحدة',
  12: 'استدر إلى الخلف من اليمين',
  13: 'استدر إلى الخلف من اليسار',
  14: 'انعطف يسارًا بحدة',
  15: 'انعطف يسارًا',
  16: 'انعطف يسارًا قليلًا',
  17: 'تابع مستقيمًا واسلك المنحدر',
  18: 'اسلك المنحدر على اليمين',
  19: 'اسلك المنحدر على اليسار',
  20: 'اسلك المخرج على اليمين',
  21: 'اسلك المخرج على اليسار',
  22: 'واصل مستقيمًا',
  23: 'التزم اليمين',
  24: 'التزم اليسار',
  25: 'اندمج في حركة السير',
  27: 'اخرج من الدوّار',
  28: 'اركب العبّارة',
  29: 'انزل من العبّارة',
  37: 'اندمج في حركة السير يمينًا',
  38: 'اندمج في حركة السير يسارًا',
  39: 'استخدم المصعد',
  40: 'استخدم الدرج',
  41: 'استخدم السلم المتحرك',
  42: 'ادخل المبنى',
  43: 'اخرج من المبنى',
};

/** One maneuver, without the final full stop. */
function sentence(m: DirectionsInput): string {
  const names = (m.type === 26 ? m.roundabout_exit_street_names : undefined) ?? m.begin_street_names ?? m.street_names ?? [];
  const road = names.slice(0, 2).join(' / ');
  if (m.type >= 1 && m.type <= 3) {
    const way = m.bearing_after === undefined ? '' : ` نحو ${COMPASS[Math.round(m.bearing_after / 45) % 8]}`;
    return `انطلق${way}${road ? ` على ${road}` : ''}`;
  }
  if (m.type === 7) return road ? `تابع على ${road}` : 'تابع مستقيمًا';
  const list = (sign?: { text: string }[]) =>
    (sign ?? [])
      .slice(0, 2)
      .map((s) => s.text)
      .join(' / ');
  const exit = list(m.sign?.exit_number_elements);
  const toward = list(m.sign?.exit_toward_elements);
  const branch = road || list(m.sign?.exit_branch_elements);
  const nth = m.roundabout_exit_count;
  const action = m.type === 26 ? `ادخل الدوّار${nth ? ` واسلك المخرج ${ORDINALS[nth - 1] ?? `رقم ${nth}`}` : ''}` : ACTIONS[m.type];
  if (!action) return m.instruction.replace(/\.$/, '');
  if (m.type >= 4 && m.type <= 6) return action;
  // "على" (on) where one goes on, keeps to a side or merges, "إلى" (into) where one turns.
  const onto = [8, 22, 23, 24, 25, 37, 38].includes(m.type) ? 'على' : 'إلى';
  return [
    m.type === 20 || m.type === 21 ? action.replace('المخرج', exit ? `المخرج ${exit}` : 'المخرج') : action,
    branch && (m.type === 28 ? `(${branch})` : `${onto} ${branch}`),
    toward && `باتجاه ${toward}`,
  ]
    .filter(Boolean)
    .join(' ');
}

/** What to show and say for maneuver `i` of a leg (the same three texts Valhalla gives). */
export function arabicDirections(leg: DirectionsInput[], i: number): { instruction: string; verbal: string; alert: string | null } {
  const own = sentence(leg[i]);
  const next = leg[i].verbal_multi_cue ? leg[i + 1] : undefined;
  return {
    instruction: `${own}.`,
    verbal: next ? `${own}، ثم ${sentence(next)}.` : `${own}.`,
    alert: i ? `${own}.` : null,
  };
}
