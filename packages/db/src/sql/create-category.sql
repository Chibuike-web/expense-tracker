insert into categories (name) values (?)
returning id, name, created_at as createdAt;
