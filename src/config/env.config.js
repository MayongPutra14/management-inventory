import dotenv from "dotenv";

const environment = process.env.NODE_ENV || "development";

dotenv.config({
  path: `.env.${environment}`,
});

export const env = {
  nodeEnv: environment,
  port: Number(process.env.PORT || 5000),
};
