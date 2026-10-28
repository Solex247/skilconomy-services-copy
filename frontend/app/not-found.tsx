import { ErrorSuiteContent } from "@/components/sections/error/ErrorSuiteContent";

export default function NotFound() {
  return <ErrorSuiteContent initialScenario="404" showToolbar={true} />;
}
