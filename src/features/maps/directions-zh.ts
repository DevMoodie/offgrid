// Route directions in Chinese. Valhalla has no Chinese narrative (3.9.1), so the sentence is built here from the
// maneuver's type, street and signs, for the step list, the card, the car and the voice. A maneuver type we don't
// know keeps Valhalla's English. Pure (no `@/` imports) so `node --test` can load it.

type Sign = { text: string }[];

export type DirectionsInput = {
  type: number;
  instruction: string;
  street_names?: string[];
  begin_street_names?: string[];
  roundabout_exit_street_names?: string[];
  roundabout_exit_count?: number;
  bearing_after?: number;
  verbal_multi_cue?: boolean;
  sign?: { exit_number_elements?: Sign; exit_branch_elements?: Sign; exit_toward_elements?: Sign };
};

const COMPASS = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];

/** Valhalla's maneuver types (proto DirectionsLeg.Maneuver.Type) → what to do. */
const ACTIONS: Record<number, string> = {
  4: '到达目的地',
  5: '到达目的地，目的地在右侧',
  6: '到达目的地，目的地在左侧',
  8: '继续直行',
  9: '向右前方行驶',
  10: '右转',
  11: '向右急转',
  12: '向右掉头',
  13: '向左掉头',
  14: '向左急转',
  15: '左转',
  16: '向左前方行驶',
  17: '直行进入匝道',
  18: '从右侧进入匝道',
  19: '从左侧进入匝道',
  20: '从右侧出口驶出',
  21: '从左侧出口驶出',
  22: '保持直行',
  23: '靠右行驶',
  24: '靠左行驶',
  25: '汇入主路',
  27: '驶出环岛',
  28: '乘坐轮渡',
  29: '离开轮渡',
  37: '向右汇入主路',
  38: '向左汇入主路',
  39: '乘坐电梯',
  40: '走楼梯',
  41: '乘坐自动扶梯',
  42: '进入建筑物',
  43: '离开建筑物',
};

const onFoot = (s: string) => s.replace('行驶', '走');
/** A space between Chinese and a Latin street name. */
const spaced = (s: string) =>
  s.replace(/(\p{Script=Han})(\p{Script=Latin})/gu, '$1 $2').replace(/(\p{Script=Latin})(\p{Script=Han})/gu, '$1 $2');

/** One maneuver, without the final full stop. `foot`: walking, so nobody is told to "drive". */
function sentence(m: DirectionsInput, foot: boolean): string {
  const names = (m.type === 26 ? m.roundabout_exit_street_names : undefined) ?? m.begin_street_names ?? m.street_names ?? [];
  const road = names.slice(0, 2).join(' / ');
  if (m.type >= 1 && m.type <= 3) {
    const way = m.bearing_after === undefined ? '' : `向${COMPASS[Math.round(m.bearing_after / 45) % 8]}`;
    return spaced(`${road ? `沿${road}` : ''}${way}出发`);
  }
  if (m.type === 7) return spaced(road ? `继续沿${road}前行` : '继续直行');
  const list = (sign?: Sign) =>
    (sign ?? [])
      .slice(0, 2)
      .map((s) => s.text)
      .join(' / ');
  const exit = list(m.sign?.exit_number_elements);
  const toward = list(m.sign?.exit_toward_elements);
  const branch = road || list(m.sign?.exit_branch_elements);
  const action =
    m.type === 26 ? (m.roundabout_exit_count ? `进入环岛，从第 ${m.roundabout_exit_count} 个出口驶出` : '进入环岛') : ACTIONS[m.type];
  if (!action) return m.instruction.replace(/[.。]$/, '');
  return spaced(
    [
      (foot ? onFoot(action) : action).replace('侧出口', exit ? `侧 ${exit} 号出口` : '侧出口'),
      branch && !(m.type >= 4 && m.type <= 6) ? `${m.type === 28 ? '' : '进入'}${branch}` : '',
      toward ? `往${toward}方向` : '',
    ]
      .filter(Boolean)
      .join('，'),
  );
}

/** What to show and say for maneuver `i` of a leg (the same three texts Valhalla gives). */
export function chineseDirections(
  leg: DirectionsInput[],
  i: number,
  foot: boolean,
): { instruction: string; verbal: string; alert: string | null } {
  const own = sentence(leg[i], foot);
  const next = leg[i].verbal_multi_cue ? leg[i + 1] : undefined;
  return {
    instruction: `${own}。`,
    verbal: next ? `${own}，然后${sentence(next, foot)}。` : `${own}。`,
    alert: i ? `${own}。` : null,
  };
}
