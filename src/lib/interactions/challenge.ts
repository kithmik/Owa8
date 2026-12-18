export type ChallengeChoice = {
  id: string;
  text: string;
  explanation?: string;
};

export type ChallengeValidation =
  | { isCorrect: true; message: string }
  | { isCorrect: false; message: string };

export function validateChallengeAnswer(
  selectedOptionId: string | null,
  correctOptionId: string,
  explanation: string,
  selectedExplanation?: string,
): ChallengeValidation {
  if (!selectedOptionId) {
    return {
      isCorrect: false,
      message: "Choose an answer before checking.",
    };
  }

  if (selectedOptionId === correctOptionId) {
    return {
      isCorrect: true,
      message: `Correct. ${explanation}`,
    };
  }

  return {
    isCorrect: false,
    message: selectedExplanation
      ? `Incorrect. ${selectedExplanation}`
      : "Incorrect. Review the explanation and try again.",
  };
}
