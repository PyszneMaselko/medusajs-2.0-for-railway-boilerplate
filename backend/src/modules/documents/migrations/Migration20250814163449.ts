import { Migration } from '@mikro-orm/migrations';

export class Migration20250814163449 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "document" ("id" text not null, "docx_file_id" text not null, "docx_file_url" text not null, "pdf_file_id" text not null, "pdf_file_url" text not null, "status" text check ("status" in ('-', 'Error', 'Ordered', 'AI generated', 'Uploaded manually', 'Confirmed', 'Sent')) not null, "is_temporary" boolean not null default false, "chat_history" jsonb not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "document_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_document_deleted_at" ON "document" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "document" cascade;`);
  }

}
