import type { EnvironmentConfig } from "../types/environment.js";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function loadEnvironment(): EnvironmentConfig {
  return {
    baseUrl: process.env.BASE_URL?.trim() || "https://www.saucedemo.com",
    username: required("SAUCE_USERNAME"),
    password: required("SAUCE_PASSWORD")
  };
}
