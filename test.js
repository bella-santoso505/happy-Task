'use strict';

const assert = require('node:assert/strict');
const { renderTasks } = require('./index.js');

assert.equal(
  renderTasks([]),
  '<section aria-label="Tasks"><p>0/0 complete</p><ul></ul></section>'
);

assert.equal(
  renderTasks([{ title: 'Ship', done: true }, { title: 'Rest' }]),
  '<section aria-label="Tasks"><p>1/2 complete</p><ul>' +
    '<li><label><input type="checkbox" disabled checked> Ship</label></li>' +
    '<li><label><input type="checkbox" disabled> Rest</label></li>' +
    '</ul></section>'
);

assert.ok(renderTasks([{ title: `<b>"Tom" & 'Jo'</b>`, done: false }])
  .includes('&lt;b&gt;&quot;Tom&quot; &amp; &#39;Jo&#39;&lt;/b&gt;'));

for (const value of [null, undefined, {}, 'tasks']) {
  assert.throws(() => renderTasks(value), TypeError);
}
for (const task of [null, {}, { title: 1 }, { title: '  ' }, { title: 'Go', done: 'yes' }]) {
  assert.throws(() => renderTasks([task]), TypeError);
}

console.log('All tests passed.');
