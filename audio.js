// Both the game speakers and the recorder receive the game's master mix.
(() => {
  let context, output, recording;
  function gameContext(options) {
    if (!context) {
      const Context = window.AudioContext || window.webkitAudioContext;
      context = new Context(options);
      output = context.createGain();
      recording = context.createMediaStreamDestination();
      output.connect(context.destination);
      output.connect(recording);
    }
    return context;
  }
  window.studioAudio = {
    context: gameContext,
    output() { gameContext(); return output; },
    track() {
      const ctx = gameContext();
      ctx.resume().catch(() => {});
      return recording.stream.getAudioTracks()[0].clone();
    }
  };
  const unlock = () => { if (context && context.state !== "running") context.resume().catch(() => {}); };
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("keydown", unlock, true);
})();
