-- Expense Tracker MVP schema
-- Amounts are stored in the smallest currency unit (for example, kobo).

pragma foreign_keys = on;

create table if not exists categories (
	id integer primary key,
	name text not null unique,
	created_at text not null default current_timestamp
);

create table if not exists expenses (
	id integer primary key,
	amount integer not null check (amount > 0),
	currency text not null default 'NGN',
	description text not null,
	spent_at text not null,
	category_id integer not null,
	created_at text not null default current_timestamp,
	updated_at text not null default current_timestamp,
	foreign key (category_id) references categories (id)
		on update cascade
		on delete restrict
);

create index if not exists expenses_category_id_idx
	on expenses (category_id);

create index if not exists expenses_spent_at_idx
	on expenses (spent_at);

create trigger if not exists expenses_updated_at_trigger
after update on expenses
for each row
begin
	update expenses
	set updated_at = current_timestamp
	where id = old.id;
end;
