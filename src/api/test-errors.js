
import axios from "axios";
import { getErrorMessage } from "./errors.js";

const testErrors = [
  new Error("Unexpected problem"),
  {
    isAxiosError: true,
    code: "ECONNABORTED",
    message: "timeout",
  },
  {
    isAxiosError: true,
    response: { status: 404 },
  },
  {
    isAxiosError: true,
    response: { status: 401 },
  },
  {
    isAxiosError: true,
    response: { status: 500 },
  },
];

testErrors.forEach((error, index) => {
  console.log(
    `Test ${index + 1}:`,
    getErrorMessage(error)
  );
});
