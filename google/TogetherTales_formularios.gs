/**
 * TogetherTales — Formularios de la demo (Apps Script)
 * ------------------------------------------------------------
 * Qué hace (una sola vez, con setup):
 *  1. Crea el formulario "Crea tu historia" y el formulario "Tu opinión".
 *  2. Guarda las respuestas de ambos en ESTA hoja de cálculo (una pestaña por formulario).
 *  3. Activa correos automáticos:
 *     - A quien envía su historia: confirmación bonita en su idioma (ES/EN).
 *     - A ti: aviso con el resumen de cada historia y cada opinión nueva.
 *  4. En la pestaña "Historias", al elegir "Enviar ahora" en la columna Estado,
 *     envía el resultado (enlace a la ilustración o video) a esa persona.
 *  5. Escribe en la pestaña "Configuración" los dos enlaces que la web necesita.
 *
 * Cómo instalarlo: script.google.com > Nuevo proyecto, pega este archivo, guarda,
 * elige "setup" y pulsa Ejecutar. Acepta los permisos.
 */

const SHEET_ID = '1GLs5pEK7ExYqQLNfOLmr9gtbrKooyhk5OLg2OfsOgd4'; // hoja "TogetherTales — Demo"
const OWNER_NAME = 'Alfredo — TogetherTales';

const Q = {
  name: 'Tu nombre · Your name',
  email: 'Tu correo (aquí te enviaremos tu historia) · Your email',
  lang: 'Idioma de tu historia · Story language',
  title: 'Ponle un nombre a tu recuerdo · Name your memory',
  story: '¿Qué sucedió? · What happened?',
  people: '¿Quiénes aparecen? Describe a cada persona · Who is in it?',
  lesson: '¿Qué te enseñó ese momento? · What did it teach you?',
  forWhom: '¿Para quién es esta historia? · Who is this story for?',
  photo: 'Enlace a una foto de referencia (opcional) · Reference photo link (optional)',
  plan: '¿Qué te gustaría recibir? · What would you like to receive?',
  consent: 'Autorización · Consent'
};
const PLAN_FREE = 'Mi recuerdo ilustrado (gratis en la demo) · My illustrated memory (free in the demo)';
const PLAN_PREMIUM = 'Me interesa que cobre vida: video animado + narración (Premium) · Bring it to life: animated video + narration (Premium)';
const LANG_ES = 'Español';
const LANG_EN = 'English';
const RESULT_COL = 'Enlace del resultado';
const STATUS_COL = 'Estado';

function setup() {
  const ss = SpreadsheetApp.openById(SHEET_ID);

  // ---------- Formulario 1: Crea tu historia ----------
  const story = FormApp.create('TogetherTales — Crea tu historia · Create your story');
  story.setDescription(
    'Cuéntanos un recuerdo y lo convertiremos en una ilustración con estilo de cuento animado. ' +
    'Te la enviaremos a tu correo.\n\nTell us a memory and we will turn it into an animated-storybook illustration, sent to your email.'
  );
  story.setConfirmationMessage('¡Gracias! Tu recuerdo ya está en camino. Revisa tu correo. · Thank you! Your memory is on its way. Check your email.');
  story.setShowLinkToRespondAgain(true);

  story.addTextItem().setTitle(Q.name).setRequired(true);
  story.addTextItem().setTitle(Q.email).setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  const langItem = story.addMultipleChoiceItem().setTitle(Q.lang).setRequired(true);
  langItem.setChoiceValues([LANG_ES, LANG_EN]);
  const titleItem = story.addTextItem().setTitle(Q.title).setRequired(true)
    .setHelpText('Ej. / e.g. "El consejo de mi abuelo"');
  const storyItem = story.addParagraphTextItem().setTitle(Q.story).setRequired(true)
    .setHelpText('Cuéntalo como si conversaras con alguien querido. · Tell it as if talking to someone you love.');
  story.addParagraphTextItem().setTitle(Q.people).setRequired(true)
    .setHelpText('Edad aproximada, cabello, ropa, algo que lo haga especial (un sombrero, unos lentes…). · Approx. age, hair, clothes, a special detail.');
  story.addParagraphTextItem().setTitle(Q.lesson);
  story.addTextItem().setTitle(Q.forWhom);
  story.addTextItem().setTitle(Q.photo)
    .setHelpText('Comparte un enlace de Google Drive o Google Fotos con acceso "cualquier persona con el enlace". · Share a Drive/Photos link set to "anyone with the link".');
  story.addMultipleChoiceItem().setTitle(Q.plan).setRequired(true).setChoiceValues([PLAN_FREE, PLAN_PREMIUM]);
  story.addCheckboxItem().setTitle(Q.consent).setRequired(true).setChoiceValues([
    'Autorizo a TogetherTales a usar lo que comparto solo para crear mi historia. Si aparecen menores, soy su madre, padre o tutor. · ' +
    'I authorize TogetherTales to use what I share only to create my story. If minors appear, I am their parent or guardian.'
  ]);

  // ---------- Formulario 2: Tu opinión ----------
  const fb = FormApp.create('TogetherTales — Tu opinión · Your feedback');
  fb.setDescription('Estamos construyendo TogetherTales con familias como la tuya. Tu opinión nos ayuda muchísimo. · We are building TogetherTales with families like yours.');
  fb.setConfirmationMessage('¡Gracias por ayudarnos a crecer! · Thank you for helping us grow!');
  fb.addScaleItem().setTitle('¿Cuánto te emocionó la experiencia? · How moving was it?').setBounds(1, 5)
    .setLabels('Poco · A little', 'Muchísimo · A lot').setRequired(true);
  fb.addScaleItem().setTitle('¿Qué tan probable es que recomiendes TogetherTales? · How likely are you to recommend it?')
    .setBounds(0, 10).setLabels('Nada probable · Not likely', 'Muy probable · Very likely').setRequired(true);
  fb.addParagraphTextItem().setTitle('¿Qué sentiste o qué recuerdo despertó en ti? · What did you feel?');
  fb.addParagraphTextItem().setTitle('¿Qué mejorarías? · What would you improve?');
  fb.addMultipleChoiceItem().setTitle('¿Pagarías por ver tu recuerdo animado y narrado? · Would you pay for an animated, narrated version?')
    .setChoiceValues(['Sí · Yes', 'Tal vez · Maybe', 'No']);
  fb.addMultipleChoiceItem().setTitle('¿Cuánto te parecería justo pagar? · What would feel like a fair price?')
    .setChoiceValues(['Menos de S/ 20 · Under US$5', 'S/ 20 – 50 · US$5–15', 'S/ 50 – 100 · US$15–30', 'Más de S/ 100 · Over US$30']);
  fb.addTextItem().setTitle('Tu correo, si quieres que te contactemos (opcional) · Your email (optional)');

  // ---------- Respuestas a esta hoja ----------
  story.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  fb.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(3000);
  renameResponseSheets_(ss, story, fb);

  // ---------- Correos automáticos ----------
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('alRecibirHistoria').forForm(story).onFormSubmit().create();
  ScriptApp.newTrigger('alRecibirOpinion').forForm(fb).onFormSubmit().create();
  ScriptApp.newTrigger('alEditar').forSpreadsheet(ss).onEdit().create();

  // ---------- Enlaces para la web ----------
  const prefill = story.createResponse()
    .withItemResponse(langItem.createResponse(LANG_ES))
    .withItemResponse(titleItem.createResponse('__TITLE__'))
    .withItemResponse(storyItem.createResponse('__STORY__'))
    .toPrefilledUrl();
  const cfg = ss.getSheetByName('Configuración') || ss.insertSheet('Configuración');
  cfg.clear();
  cfg.getRange(1, 1, 6, 2).setValues([
    ['Qué es', 'Enlace'],
    ['STORY_PREFILL_URL (pégalo en la web)', prefill],
    ['FEEDBACK_URL (pégalo en la web)', fb.getPublishedUrl()],
    ['Editar formulario de historias', story.getEditUrl()],
    ['Editar formulario de opinión', fb.getEditUrl()],
    ['Correo que recibe los avisos', Session.getEffectiveUser().getEmail()]
  ]);
  cfg.setColumnWidth(1, 320); cfg.setColumnWidth(2, 720);
  cfg.getRange('A1:B1').setFontWeight('bold');
  Logger.log('STORY_PREFILL_URL: ' + prefill);
  Logger.log('FEEDBACK_URL: ' + fb.getPublishedUrl());
}

function renameResponseSheets_(ss, story, fb) {
  ss.getSheets().forEach(function (sh) {
    const url = sh.getFormUrl && sh.getFormUrl();
    if (!url) return;
    if (url.indexOf(story.getId()) > -1) {
      sh.setName('Historias');
      const lastCol = sh.getLastColumn();
      sh.getRange(1, lastCol + 1, 1, 2).setValues([[STATUS_COL, RESULT_COL]]).setFontWeight('bold').setBackground('#FFE6C4');
      const rule = SpreadsheetApp.newDataValidation().requireValueInList(['Pendiente', 'Enviar ahora'], true).setAllowInvalid(true).build();
      sh.getRange(2, lastCol + 1, 999, 1).setDataValidation(rule);
      sh.setFrozenRows(1);
    } else if (url.indexOf(fb.getId()) > -1) {
      sh.setName('Opiniones');
    }
  });
}

// ---------- Al recibir una historia ----------
function alRecibirHistoria(e) {
  const a = answers_(e.response);
  const en = a[Q.lang] === LANG_EN;
  const name = (a[Q.name] || '').split(' ')[0];
  const premium = a[Q.plan] === PLAN_PREMIUM;

  const subject = en ? 'Your memory is on its way ✨ — TogetherTales' : 'Tu recuerdo ya está en camino ✨ — TogetherTales';
  const body = en
    ? '<p>Hi ' + esc_(name) + ',</p><p>We received <b>“' + esc_(a[Q.title]) + '”</b>. Thank you for trusting us with something so personal.</p>' +
      '<p>We are turning it into an illustration in animated-storybook style. You will receive it at this email within the next few days.</p>' +
      (premium ? '<p>You also told us you would like to see it <b>come to life</b> with animation and narration. We will write to you with the details.</p>' : '') +
      '<p>Some stories should never be lost.</p>'
    : '<p>Hola ' + esc_(name) + ',</p><p>Recibimos <b>“' + esc_(a[Q.title]) + '”</b>. Gracias por confiarnos algo tan tuyo.</p>' +
      '<p>Lo estamos convirtiendo en una ilustración con estilo de cuento animado. Te llegará a este correo en los próximos días.</p>' +
      (premium ? '<p>También nos contaste que te gustaría verlo <b>cobrar vida</b> con animación y narración. Te escribiremos con los detalles.</p>' : '') +
      '<p>Hay historias que nunca deberíamos perder.</p>';
  MailApp.sendEmail({ to: a[Q.email], subject: subject, htmlBody: wrap_(body), name: 'TogetherTales' });

  const ss = SpreadsheetApp.openById(SHEET_ID);
  const owner = Session.getEffectiveUser().getEmail();
  const rows = Object.keys(a).map(function (k) { return '<tr><td style="padding:6px 10px;color:#6b6380;vertical-align:top">' + esc_(k) + '</td><td style="padding:6px 10px">' + esc_(a[k]).replace(/\n/g, '<br>') + '</td></tr>'; }).join('');
  MailApp.sendEmail({
    to: owner,
    subject: (premium ? '⭐ PREMIUM · ' : '') + 'Nueva historia: ' + a[Q.title] + ' (' + a[Q.name] + ')',
    htmlBody: wrap_('<p>Nueva historia recibida.</p><table style="border-collapse:collapse;font-size:14px">' + rows + '</table><p><a href="' + ss.getUrl() + '">Abrir la hoja de respuestas</a></p>'),
    name: 'TogetherTales Demo'
  });
}

// ---------- Al recibir una opinión ----------
function alRecibirOpinion(e) {
  const a = answers_(e.response);
  const rows = Object.keys(a).map(function (k) { return '<tr><td style="padding:6px 10px;color:#6b6380;vertical-align:top">' + esc_(k) + '</td><td style="padding:6px 10px">' + esc_(a[k]) + '</td></tr>'; }).join('');
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'Nueva opinión en TogetherTales',
    htmlBody: wrap_('<table style="border-collapse:collapse;font-size:14px">' + rows + '</table>'),
    name: 'TogetherTales Demo'
  });
}

// ---------- Entregar el resultado: elige "Enviar ahora" en la columna Estado ----------
function alEditar(e) {
  const sh = e.range.getSheet();
  if (sh.getName() !== 'Historias' || e.range.getRow() < 2 || String(e.value) !== 'Enviar ahora') return;
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  if (e.range.getColumn() !== head.indexOf(STATUS_COL) + 1) return;
  const row = e.range.getRow();
  const val = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
  const get = function (h) { const i = head.indexOf(h); return i > -1 ? String(val[i] || '') : ''; };
  const link = get(RESULT_COL);
  if (!link) { e.range.setValue('Falta el enlace del resultado'); return; }
  const en = get(Q.lang) === LANG_EN;
  const name = get(Q.name).split(' ')[0];
  const title = get(Q.title);
  const subject = en ? 'Your story is ready: “' + title + '” ✨' : 'Tu historia está lista: “' + title + '” ✨';
  const body = en
    ? '<p>Hi ' + esc_(name) + ',</p><p>Your memory <b>“' + esc_(title) + '”</b> is now a story you can keep and share.</p>' +
      button_(link, 'See my story') +
      '<p>Want to see it <b>come to life</b>, animated and narrated? Just reply to this email.</p><p>We would love to hear what you felt: <a href="' + feedbackUrl_() + '">leave us your feedback</a>.</p>'
    : '<p>Hola ' + esc_(name) + ',</p><p>Tu recuerdo <b>“' + esc_(title) + '”</b> ya es una historia que puedes guardar y compartir.</p>' +
      button_(link, 'Ver mi historia') +
      '<p>¿Te gustaría verla <b>cobrar vida</b>, animada y narrada? Solo responde a este correo.</p><p>Nos encantaría saber qué sentiste: <a href="' + feedbackUrl_() + '">déjanos tu opinión</a>.</p>';
  MailApp.sendEmail({ to: get(Q.email), subject: subject, htmlBody: wrap_(body), name: 'TogetherTales' });
  e.range.setValue('Enviado ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm'));
}

// ---------- Utilidades ----------
function answers_(response) {
  const out = {};
  response.getItemResponses().forEach(function (r) {
    const v = r.getResponse();
    out[r.getItem().getTitle()] = Array.isArray(v) ? v.join(', ') : String(v);
  });
  return out;
}
function feedbackUrl_() {
  const cfg = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Configuración');
  return cfg ? cfg.getRange('B3').getValue() : '#';
}
function esc_(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function button_(href, label) {
  return '<p style="margin:28px 0"><a href="' + href + '" style="background:#FFC477;color:#1A1430;text-decoration:none;font-weight:700;padding:14px 26px;border-radius:999px;display:inline-block">' + label + '</a></p>';
}
function wrap_(inner) {
  return '<div style="background:#0A0F24;padding:32px 12px;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#FFFBF5;border-radius:20px;padding:32px;color:#1A1430;font-size:16px;line-height:1.6">' +
    '<p style="margin:0 0 20px;font-family:Georgia,serif;font-size:24px;font-weight:bold;color:#1A1430">Together<span style="color:#E07A3A">Tales</span></p>' +
    inner + '<p style="margin-top:28px;color:#6b6380;font-size:13px">' + OWNER_NAME + '</p></div></div>';
}
