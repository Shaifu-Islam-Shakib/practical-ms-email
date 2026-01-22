CREATE TABLE "email" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sender" varchar,
	"recipient" varchar NOT NULL,
	"body" text,
	"subject" varchar,
	"source" varchar NOT NULL,
	"sent_at" timestamp DEFAULT now()
);
