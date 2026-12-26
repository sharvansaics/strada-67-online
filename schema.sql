CREATE TABLE `drivers` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`code` text NOT NULL,
	`ticket` text NOT NULL,
	`name` text NOT NULL,
	`color` integer NOT NULL,
	`stamp` integer NOT NULL,
	`seq` integer DEFAULT 0 NOT NULL,
	`state` text,
	FOREIGN KEY (`code`) REFERENCES `rooms`(`code`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `room_driver` ON `drivers` (`code`,`ticket`);--> statement-breakpoint
CREATE TABLE `pads` (
	`token` text PRIMARY KEY NOT NULL,
	`expires` integer NOT NULL,
	`stamp` integer DEFAULT 0 NOT NULL,
	`controls` text,
	`offer` text,
	`answer` text
);
--> statement-breakpoint
CREATE INDEX `expired_pads` ON `pads` (`expires`);--> statement-breakpoint
CREATE TABLE `rooms` (
	`code` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`track` integer NOT NULL,
	`laps` integer NOT NULL,
	`start` integer DEFAULT 0 NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `expired_rooms` ON `rooms` (`expires`);
ALTER TABLE `rooms` ADD `fun` integer DEFAULT 0 NOT NULL;