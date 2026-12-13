const statuses = ['To Do', 'In Progress', 'Done'];
const key = 'mini-jira-tickets-v1';
let tickets = JSON.parse(localStorage.getItem(key) || '[]');
const board = document.querySelector('#board');
const form = document.querySelector('#ticket-form');
function save() { localStorage.setItem(key, JSON.stringify(tickets)); render(); }
function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function render() {
  board.replaceChildren();
  for (const status of statuses) {
    const column = element('section', undefined, 'column');
    const items = tickets.filter(t => t.status === status);
    column.append(element('h2', `${status} (${items.length})`));
    for (const ticket of items) {
      const card = element('article', undefined, 'ticket');
      card.append(element('small', ticket.id), element('h3', ticket.title), element('p', `Assignee: ${ticket.assignee}`), element('p', `Priority: ${ticket.priority}`, 'priority'));
      const select = element('select');
      select.setAttribute('aria-label', 'Ticket status');
      for (const s of statuses) { const option = element('option', s); option.value = s; select.append(option); }
      select.value = ticket.status;
      select.addEventListener('change', () => { ticket.status = select.value; save(); });
      const remove = element('button', 'Delete', 'delete');
      remove.addEventListener('click', () => { if (confirm('Delete this ticket?')) { tickets = tickets.filter(t => t.id !== ticket.id); save(); } });
      card.append(select, remove); column.append(card);
    }
    board.append(column);
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const title = data.get('title').trim();
  if (!title) return;
  tickets.push({id: 'DEV-' + crypto.randomUUID().slice(0,8), title, assignee: data.get('assignee').trim() || 'Unassigned', priority: data.get('priority'), status: 'To Do'});
  form.reset(); save();
});
render();
