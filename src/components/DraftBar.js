export default function DraftBar({ onHide }) {
  return (
    <div className="draftbar" role="note">
      <div className="wrap">
        <span>Draft preview. Underlined text marked <span className="ph">like this</span> is placeholder content to replace.</span>
        <button type="button" onClick={onHide}>Preview without markers</button>
      </div>
    </div>
  );
}
