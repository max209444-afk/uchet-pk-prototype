// Карточки и история записываются одним вызовом. При ошибке исходные данные остаются в памяти.
const storageKey = 'uchetpk.registry.v1';
let snapshot = null;
let blocked = false;

function loadRegistry() {
  const state = init();
  try {
    snapshot = localStorage.getItem(storageKey);
    if (snapshot !== null) {
      const data = JSON.parse(snapshot);
      if (!Array.isArray(data) || !data.every(row =>
        Number.isInteger(row.id) && Array.isArray(row.history) && Array.isArray(row.hw)
        && ['model','inv','room','date','issue'].every(k => typeof row[k] === 'string')
        && statuses[row.status])) throw Error('Invalid registry');
      state.db = data;
      state.id = data[0]?.id ?? null;
    }
  } catch {
    blocked = true;
    alert('Хранилище недоступно. Демо открыто только для чтения.');
  }
  return state;
}

function commitChange(current, change) {
  const next = JSON.parse(JSON.stringify(current));
  change(next);
  if (Object.keys(next.errors).length) return next;
  try {
    if (blocked || localStorage.getItem(storageKey) !== snapshot) {
      alert('Данные изменились в другой вкладке или недоступны. Обновите страницу. Изменения не записаны.');
      return current;
    }
    const value = JSON.stringify(next.db);
    localStorage.setItem(storageKey, value);
    snapshot = value;
    return next;
  } catch {
    alert('Не удалось сохранить данные. Проверьте доступ к хранилищу. Заполненные поля сохранены в форме.');
    return current;
  }
}
