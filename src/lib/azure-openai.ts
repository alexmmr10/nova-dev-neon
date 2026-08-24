import "server-only";
import { AzureOpenAI } from "openai";

const requiredEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`[azure-openai] La variable de entorno ${key} es obligatoria`);
  }
  return value;
};

let cachedClient: AzureOpenAI | null = null;

export function getAzureOpenAI(): AzureOpenAI {
  cachedClient ??= new AzureOpenAI({
    endpoint: requiredEnv("AZURE_OPENAI_ENDPOINT"),
    apiKey: requiredEnv("AZURE_OPENAI_API_KEY"),
    apiVersion: process.env.AZURE_OPENAI_API_VERSION ?? "2024-10-21",
  });
  return cachedClient;
}

export function getDeploymentName(): string {
  return requiredEnv("AZURE_OPENAI_DEPLOYMENT");
}
