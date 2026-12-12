#!/usr/bin/env node
// Create a new ARCANE Ed25519 release keypair. The private key is written outside
// the repository and is never printed. Only the raw public key may be committed.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const directory = path.join(os.homedir(), ".config", "arcane");
const privatePath = path.join(directory, "release-ed25519.pem");
fs.mkdirSync(directory, { recursive: true, mode: 0o700 });

if (fs.existsSync(privatePath)) {
  console.error(`Refusing to overwrite existing private key: ${privatePath}`);
  console.error("Back it up securely or choose another machine; do not delete it casually.");
  process.exit(1);
}

const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
const privatePem = privateKey.export({ type: "pkcs8", format: "pem" });
const publicDer = publicKey.export({ type: "spki", format: "der" });
const rawPublicKey = publicDer.subarray(-32);

fs.writeFileSync(privatePath, privatePem, { flag: "wx", mode: 0o600 });
try { fs.chmodSync(privatePath, 0o600); } catch {}

console.log("Private key saved outside the repository:");
console.log(privatePath);
console.log("\nPublic key for chromium/patches/0533-ARCANE-rebrand-product-identity-and-logo.patch:");
console.log(Array.from(rawPublicKey, (byte) => `0x${byte.toString(16).padStart(2, "0")}`).join(", "));
console.log("\nNever upload, paste, or commit the private PEM file.");
