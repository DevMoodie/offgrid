// How a window's size (and a folding phone's fold) decides the layout. Pure, tested: src/lib/window.tsx reads the window.
//
//   rail     the tabs stand at the side: iPad and tablet on their side, iPhone Duo open
//   columns  every screen shows two columns: wherever the rail is, and on an open Galaxy Z Fold, one on each side of
//            its fold with the tabs still below (its 690 pt leave no room for a rail)
//   split    a list beside what it opens: those, and an iPad upright
//   else     the phone's one column
//
// Height counts too: a big phone on its side is 950 wide and has no room for the rail.

/** The side bar: its 76 pt capsule and the air around it. */
export const RAIL_WIDTH = 104;

/** A fold's strip across the window. `active`: half open, so the two halves are two planes. */
export type Fold = { x: number; y: number; width: number; height: number; active: boolean };

export type WindowLayout = {
  rail: boolean;
  columns: boolean;
  split: boolean;
  /** Beside the rail with room for a third column or a wider second one (iPad, not an open Duo). */
  roomy: boolean;
  /** Width of the first column (beside the rail, if any). On a narrow window it ends at the middle: at the fold, if there is one. */
  pane: number;
  /** Half open on a table: where the lower half starts. Null in any other pose. */
  tableTop: number | null;
};

export function windowLayout(width: number, height: number, fold: Fold | null, insetLeft = 0): WindowLayout {
  const rail = width >= 900 && height >= 600;
  const roomy = rail && width >= 1100;
  const upright = fold && fold.height > fold.width ? fold.x + fold.width / 2 : null;
  const columns = rail || (upright !== null && width >= 600 && height >= 600);
  const pane = !columns ? 0 : roomy ? 380 : Math.round(upright ?? width / 2) - (rail ? RAIL_WIDTH + insetLeft : 0);
  return {
    rail,
    columns,
    split: columns || (width >= 740 && height >= 600),
    roomy,
    pane,
    tableTop: !columns && fold?.active && fold.width > fold.height ? Math.round(fold.y + fold.height / 2) : null,
  };
}
