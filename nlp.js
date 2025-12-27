export function initVoiceCommands(onCommand) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) return;

  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.lang = "en-US";

  recognition.onresult = (e) => {
    const text = e.results[e.results.length - 1][0].transcript.toLowerCase();
    console.log("VOICE:", text);

    if (text.includes("heart")) onCommand("heart");
    if (text.includes("flower")) onCommand("flower");
    if (text.includes("saturn")) onCommand("saturn");
    if (text.includes("firework")) onCommand("fireworks");
  };

  recognition.start();
}
