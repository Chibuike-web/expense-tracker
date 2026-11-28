select categories.id, categories.name,
       count(expenses.id) as expenseCount,
       coalesce(sum(expenses.amount), 0) as totalAmount,
       max(expenses.spent_at) as lastSpentAt
from categories
left join expenses on expenses.category_id = categories.id
group by categories.id, categories.name
order by totalAmount desc;
