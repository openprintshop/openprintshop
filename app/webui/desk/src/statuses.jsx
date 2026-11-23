// statuses.jsx — статусы заказа. Набор совпадает с бэкендом (app/db.py requests.status)
// и с мобильной админкой (app/webui/screens_admin.js ST_LABEL/ST_COLOR).
// Цветовые классы — из desktop.css (.stb.gray/.amber/.violet/.green/.red/.blue).

import { lt } from './language.js';

export const ST = {
  new:           { l: lt('Новый', 'New'),          c: 'gray' },
  // мастер одобрил и выставил счёт (этап A1, фидбэк 31.07); оплата сама переведёт «В работе»
  awaiting_payment: { l: lt('Ждёт оплаты', 'Awaiting payment'), c: 'violet' },
  in_progress:   { l: lt('В работе', 'In progress'),       c: 'amber' },
  printing:      { l: lt('Печатается', 'Printing'),     c: 'amber' },
  price_changed: { l: lt('Цена изменена', 'Price changed'),  c: 'violet' },
  invoiced:      { l: lt('Счёт выставлен', 'Invoiced'), c: 'violet' },
  printed:       { l: lt('Напечатано', 'Printed'),     c: 'green' },
  done:          { l: lt('Готово', 'Ready'),         c: 'green' },
  handed:        { l: lt('Вручено', 'Delivered'),        c: 'green' },
  // отложен — не отказ: заказ жив, просто вне очереди (сине-серый, а не красный)
  deferred:      { l: lt('Отложен', 'Deferred'),        c: 'blue' },
  rejected:      { l: lt('Отказ', 'Declined'),          c: 'red' },
  cancelled:     { l: lt('Отменён', 'Canceled'),        c: 'red' },
  self:          { l: lt('Самопечать', 'Internal print'),     c: 'blue' },
};
