import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMapUrl,
  buildPhoneHref,
  buildWhatsAppUrl,
  formatStayWhatsAppMessage,
  getNextIndex,
  getPrevIndex,
  validateContactForm,
} from './booking';

test('buildWhatsAppUrl encodes message cleanly', () => {
  const url = buildWhatsAppUrl('27695787547', 'Hello Lebakeng & Rooms');
  assert.equal(url, 'https://wa.me/27695787547?text=Hello%20Lebakeng%20%26%20Rooms');
});

test('buildPhoneHref converts SA local number to +27 international tel link', () => {
  assert.equal(buildPhoneHref('0707808654'), 'tel:+27707808654');
});

test('buildMapUrl encodes plus code properly', () => {
  assert.equal(
    buildMapUrl('GRCW+H9 Phuthaditjhaba'),
    'https://www.google.com/maps/search/?api=1&query=GRCW%2BH9%20Phuthaditjhaba',
  );
});

test('formatStayWhatsAppMessage includes session name and prices', () => {
  const msg = formatStayWhatsAppMessage('Picnic sessions', '1 hour R100 | 3 hours R150');
  assert.match(msg, /Picnic sessions/);
  assert.match(msg, /1 hour R100 \| 3 hours R150/);
});

test('validateContactForm rejects empty fields and accepts valid input', () => {
  const invalid = validateContactForm('', 'Hi');
  assert.equal(invalid.valid, false);
  assert.ok(invalid.nameError);
  assert.ok(invalid.messageError);

  const valid = validateContactForm('Lerato', 'Do you have a room available tonight?');
  assert.equal(valid.valid, true);
  assert.equal(
    valid.formattedMessage,
    'Hello Lebakeng Guesthouse, my name is Lerato. Do you have a room available tonight?',
  );
});

test('getNextIndex and getPrevIndex wrap within group bounds', () => {
  assert.equal(getNextIndex(2, 3), 0);
  assert.equal(getNextIndex(0, 3), 1);
  assert.equal(getPrevIndex(0, 3), 2);
  assert.equal(getPrevIndex(2, 3), 1);
});
