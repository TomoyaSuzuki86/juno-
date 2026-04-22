import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import { clearWeightRecords } from "../lib/storage";

afterEach(() => {
  cleanup();
  clearWeightRecords();
});
