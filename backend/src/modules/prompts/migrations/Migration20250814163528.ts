import { Migration } from '@mikro-orm/migrations';

export class Migration20250814163528 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "orderitem_prompt" ("id" text not null, "prompt" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "orderitem_prompt_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_orderitem_prompt_deleted_at" ON "orderitem_prompt" (deleted_at) WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "prompt" ("id" text not null, "prompt" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "prompt_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_prompt_deleted_at" ON "prompt" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "orderitem_prompt" cascade;`);

    this.addSql(`drop table if exists "prompt" cascade;`);
  }

}
