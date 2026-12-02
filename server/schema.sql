create table deployments (
  tx_hash          text primary key,
  chain_id         integer     not null,
  wallet_address   text        not null,
  contract_address text,
  token            jsonb       not null,
  status           text        not null,
  created_at       timestamptz not null default now()
);
create index on deployments (wallet_address, created_at desc);
create index on deployments (contract_address);
-- No column may ever hold a private key, seed phrase or wallet credential.
