class LampRoom extends Scene {
  constructor() {
    super('lamp', 'THE LAMP ROOM', [
      new Hotspot({ id: 'hotspot_mainspring', label: 'Broken Mainspring', x: 510, y: 196, w: 280, h: 250, mark: [670, 535], pin: [650, 224], labelAt: [650, 193] }),
      new Hotspot({ id: 'hotspot_widow', label: "Agatha’s Chair", x: 180, y: 278, w: 178, h: 185, mark: [425, 528], pin: [265, 286], labelAt: [200, 235] }),
      new Hotspot({ id: 'hotspot_desk', label: "Keeper’s Desk", x: 885, y: 385, w: 270, h: 140, mark: [956, 546], pin: [1014, 415], labelAt: [1030, 383] }),
      new Hotspot({ id: 'hotspot_hatch', label: 'Hatch to the Gear Loft', x: 760, y: 482, w: 120, h: 75, mark: [818, 540], pin: [820, 499], labelAt: [830, 475], enabled: false })
    ], [[110, 490], [1130, 490], [1230, 573], [75, 573]]);
  }
  update(game) {
    this.hotspots[3].enabled = game.puzzles.unsealed;
    this.hotspots[0].label = game.puzzles.lampLit ? 'Clockwork Heart' : 'Broken Mainspring';
  }
}
