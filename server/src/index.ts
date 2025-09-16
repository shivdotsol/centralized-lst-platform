import express from "express";
import dotenv from "dotenv";
import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import bs58 from "bs58";
import {
  mintTo,
  getOrCreateAssociatedTokenAccount,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  TOKEN_2022_PROGRAM_ID,
} from "@solana/spl-token";
import { ENV } from "./config/env.js";

type Tx = {
  fromUserAccount: string;
  toUserAccount: string;
  amount: number;
};

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.post("/helius", async (req, res) => {
  const { nativeTransfers } = req.body[0];
  const incomingTx: Tx = nativeTransfers.find(
    (i: Tx) => i.toUserAccount === ENV.POOL_ADDRESS
  );
  const user = new PublicKey(incomingTx.fromUserAccount);
  const mint = new PublicKey(ENV.MINT_ADDRESS);
  const connection = new Connection(ENV.RPC_URL);
  const mintAuthority = Keypair.fromSecretKey(
    bs58.decode(ENV.MINT_AUTHORITY_PRIVATE_KEY)
  );

  const ata = await getOrCreateAssociatedTokenAccount(
    connection,
    mintAuthority,
    mint,
    user,
    false,
    undefined,
    undefined,
    TOKEN_2022_PROGRAM_ID,
    ASSOCIATED_TOKEN_PROGRAM_ID
  );

  console.log(ata.address.toString());

  await mintTo(
    connection,
    mintAuthority,
    mint,
    ata.address,
    mintAuthority,
    incomingTx.amount, // for simplicity I have set native SOL value equal to my tSOL
    undefined,
    undefined,
    TOKEN_2022_PROGRAM_ID
  );
});

app.listen(PORT, () => console.log(`Listening on PORT: ${PORT}`));
