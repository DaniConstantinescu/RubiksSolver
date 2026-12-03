export interface SolveStep {
  value: string;
  step: number;
  title: string;
  description: string;
}

export const SOLVE_STEPS: readonly SolveStep[] = [
  {
    value: "step-1",
    step: 1,
    title: "The Daisy",
    description:
      "Build a White Daisy around the Yellow CENTER. Locate a white EDGE and bring it to the UP face. Continue until all of your white EDGEs are surrounding the yellow CENTER.",
  },
  {
    value: "step-2",
    step: 2,
    title: "The White Cross",
    description:
      "Continuing with the yellow face on top, move all of the white EDGE pieces to the white face. Match the white EDGE piece's adjoining tile to its CENTER piece, then rotate it to the bottom.",
  },
  {
    value: "step-3",
    step: 3,
    title: "The White Corners",
    description:
      "Locate the white CORNER pieces, then move them to the white face on the bottom, so that the two other adjoining tiles on each CORNER piece match their center faces.",
  },
  {
    value: "step-4",
    step: 4,
    title: "The Middle Layer",
    description:
      "Look for EDGE pieces that don't have a yellow tile. Then, move them into position between the CENTER pieces matching the colors on that EDGE piece.",
  },
  {
    value: "step-5",
    step: 5,
    title: "The Yellow Cross",
    description:
      "Adjust all of the yellow EDGE pieces to be face up on the UP face surrounding the yellow CENTER until the yellow cross appears on top of your Cube.",
  },
  {
    value: "step-6",
    step: 6,
    title: "The Yellow Face",
    description:
      "Flip the yellow CORNERs on the UP face so that all of the yellow tiles face up, completing the entire yellow face on your Cube.",
  },
  {
    value: "step-7",
    step: 7,
    title: "The Yellow Corners",
    description:
      "Rotate and place the yellow CORNER pieces in their correct corner positions so the colors line up with the matching faces.",
  },
  {
    value: "step-8",
    step: 8,
    title: "The Yellow Edges",
    description:
      "Cycle and position the remaining yellow EDGE pieces into place to complete the entire Rubik's Cube.",
  },
] as const;
