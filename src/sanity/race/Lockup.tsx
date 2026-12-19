// Safe to edit by hand
// The head of the Studio's menu: the stone steps, the race's name, its distances.
// The race's new logo replaces the mark here when it arrives (docs/PENDING.md).
export function Lockup() {
  return (
    <span className="rs-lockup">
      <img src="/favicon.svg" alt="" width={44} height={44} draggable={false} />
      <span>
        <span className="rs-lockup__name">Stone Steps</span>
        <span className="rs-lockup__sub">50K / 27K</span>
        <span className="rs-lockup__sub">Mt. Airy Forest</span>
      </span>
    </span>
  );
}
