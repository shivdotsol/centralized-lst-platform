import dotenv from "dotenv";
dotenv.config();

function getValue(variable: string) {
  const value = process.env[variable];
  if (!value) throw new Error(`${variable} variable not defined.`);
  return value;
}

export const ENV = {
  MINT_AUTHORITY_PRIVATE_KEY: getValue("MINT_AUTHORITY_PRIVATE_KEY"),
  MINT_AUTHORITY_ADDRESS: getValue("MINT_AUTHORITY_ADDRESS"),
  MINT_ADDRESS: getValue("MINT_ADDRESS"),
  RPC_URL: getValue("RPC_URL"),
  POOL_ADDRESS: getValue("POOL_ADDRESS"),
};
