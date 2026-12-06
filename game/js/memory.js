// Agatha remembers this visit, including kindness that has no mechanical reward.
function createMemory() {
  return {
    readLogbook: false,
    askedWhySealed: false,
    wasKindInDialogue: null,
    mentionedTobiasByName: false,
    foundWatchBeforeSlotHint: false,
    lampLit: false
  };
}
function setFlag(memory, name, value = true) {
  if (!Object.prototype.hasOwnProperty.call(memory, name)) throw new Error('Unknown memory: ' + name);
  memory[name] = value;
}
function checkFlag(memory, name) { return memory[name] === true; }
