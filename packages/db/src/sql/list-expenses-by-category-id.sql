select expenses.id, expenses.amount, expenses.currency,
       expenses.description, expenses.spent_at as spentAt,
       expenses.category_id as categoryId,
       categories.name as categoryName,
       expenses.created_at as createdAt,
       expenses.updated_at as updatedAt
from expenses
join categories on categories.id = expenses.category_id
where expenses.category_id = ?
order by expenses.spent_at desc, expenses.id desc
limit ? offset ?;
