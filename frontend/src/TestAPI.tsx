import { useEffect } from "react";
import { api } from "./api/client";

export const TestAPI = () => {
  useEffect(() => {
    const testAPI = async () => {
      try {
        console.log("Testing API connection...");
        const files = await api.listFiles();
        console.log("API test successful:", files);
      } catch (error) {
        console.error("API test failed:", error);
      }
    };

    testAPI();
  }, []);

  return (
    <div>
      <h1>API Test</h1>
      <p>Check console for API test results</p>
    </div>
  );
};
