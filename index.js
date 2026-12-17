'use strict';

const escapeHtml = (text) => text.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function renderTasks(tasks) {
  if (!Array.isArray(tasks)) {
    throw new TypeError('Expected an array of tasks');
  }

  let completed = 0;
  const items = tasks.map((task) => {
    if (!task || typeof task.title !== 'string' || !task.title.trim()) {
      throw new TypeError('Each task needs a non-empty title');
    }
    if (task.done !== undefined && typeof task.done !== 'boolean') {
      throw new TypeError('Task done must be a boolean');
    }

    if (task.done) completed += 1;
    const checked = task.done ? ' checked' : '';
    return `<li><label><input type="checkbox" disabled${checked}> ${escapeHtml(task.title)}</label></li>`;
  });

  return `<section aria-label="Tasks"><p>${completed}/${tasks.length} complete</p><ul>${items.join('')}</ul></section>`;
}

module.exports = { renderTasks };
