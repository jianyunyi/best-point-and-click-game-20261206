class GearLoft extends Scene {
  constructor() {
    super('loft', 'THE GEAR LOFT', [
      new Hotspot({ id: 'hotspot_slot', label: 'Winding Key Slot', x: 609, y: 219, w: 215, h: 199, mark: [650, 539], pin: [722, 270], labelAt: [722, 224] }),
      new Hotspot({ id: 'hotspot_panel', label: 'Loose Floor Panel', x: 851, y: 462, w: 243, h: 89, mark: [894, 547], pin: [963, 493], labelAt: [1000, 453] }),
      new Hotspot({ id: 'hotspot_return', label: 'Return to Agatha', x: 163, y: 166, w: 170, h: 325, mark: [341, 534], pin: [250, 295], labelAt: [250, 258] })
    ], [[120, 493], [1130, 493], [1220, 574], [74, 574]]);
  }
  update(game) {
    // Only the ending composition moves the return caption off the ladder.
    const labels = game.endingShot ? [[720, 222], [1000, 453], [330, 300]]
      : [[722, 224], [1000, 453], [250, 258]];
    this.hotspots.forEach((hotspot, i) => { hotspot.labelAt = labels[i]; });
    // The enlarged ending dial leaves this marker beside the case, clear of its face.
    this.hotspots[0].pin = game.endingShot ? [780, 270] : [722, 270];
  }
}
