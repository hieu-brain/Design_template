/* global React, ReactDOM, TweaksPanel, useTweaks, TweakSection, TweakText */
const { useEffect } = React;

function TweaksApp() {
  // DD_META is populated by the deck's inline <script> in <head>; use it
  // directly rather than document.currentScript (unreliable under Babel).
  const initial = (typeof window !== 'undefined' && window.DD_META) || {};

  const [tweaks, setTweak] = useTweaks({
    docTitle:  initial.docTitle  || '',
    phase:     initial.phase     || '',
    docDate:   initial.docDate   || '',
    author:    initial.author    || '',
    headerMark:initial.headerMark|| '',
  });

  // broadcast changes to the deck
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('dd-meta-changed', { detail: tweaks }));
  }, [tweaks]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Metadata tài liệu">
        <TweakText label="Tên tài liệu" value={tweaks.docTitle} onChange={v => setTweak('docTitle', v)} />
        <TweakText label="Phase / phạm vi" value={tweaks.phase} onChange={v => setTweak('phase', v)} />
        <TweakText label="Ngày phát hành" value={tweaks.docDate} onChange={v => setTweak('docDate', v)} />
        <TweakText label="Tác giả / cover mark" value={tweaks.author} onChange={v => setTweak('author', v)} />
        <TweakText label="Header mark" value={tweaks.headerMark} onChange={v => setTweak('headerMark', v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

const mount = document.createElement('div');
document.body.appendChild(mount);
ReactDOM.createRoot(mount).render(<TweaksApp />);
