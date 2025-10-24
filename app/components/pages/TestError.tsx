import React from "react";

import type { FC } from "react";

const TestError: FC = () => {
  throw new Error("This is a test error to trigger Error boundry");
};

export default TestError;
