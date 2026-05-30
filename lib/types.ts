export type Feedback = {
  id: string;
  message: string;
  createdAt: string;
};

export type ActionResult = { error: string } | { success: true };
