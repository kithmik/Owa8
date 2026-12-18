export type LabChoice = {
  id: string;
  text: string;
  explanation: string;
};

export type LabValidation =
  | { isCorrect: true; message: string }
  | { isCorrect: false; message: string };

export function validateLabChoice(
  selectedChoiceId: string | null,
  correctChoiceId: string,
  choices: LabChoice[],
): LabValidation {
  if (!selectedChoiceId) {
    return {
      isCorrect: false,
      message: "Choose one response before checking.",
    };
  }

  const selected = choices.find(({ id }) => id === selectedChoiceId);
  if (!selected) {
    return {
      isCorrect: false,
      message: "That choice is not available.",
    };
  }

  if (selectedChoiceId === correctChoiceId) {
    return {
      isCorrect: true,
      message: `Correct. ${selected.explanation}`,
    };
  }

  return {
    isCorrect: false,
    message: `Incorrect. ${selected.explanation}`,
  };
}
