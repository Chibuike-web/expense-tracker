insert into expenses (amount, currency, description, spent_at, category_id)
values (?, ?, ?, ?, ?)
returning id, amount, currency, description,
          spent_at as spentAt, category_id as categoryId,
          created_at as createdAt, updated_at as updatedAt;
