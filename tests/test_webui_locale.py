"""Keep the two web clients on the same opt-in language contract."""
import shutil
import subprocess
from pathlib import Path

import pytest

WEB = Path(__file__).resolve().parents[1] / "app" / "webui"


@pytest.mark.parametrize("page,script", [("index.html", "locale.js"), ("desk/index.html", "../locale.js")])
def test_entry_points_load_locale_before_app(page, script):
    html = (WEB / page).read_text(encoding="utf-8")
    bundle = "app.js" if page == "index.html" else "desk.js"
    assert html.index(f'<script src="{script}">') < html.index(f'<script src="{bundle}">')


def test_language_choice_survives_navigation():
    node = shutil.which("node")
    if not node:
        pytest.skip("Node is needed for the browser-side language test")
    script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(process.argv[1], 'utf8');
const values = new Map();
const storage = {getItem: key => values.get(key), setItem: (key, value) => values.set(key, value)};
function open(path, localStorage = storage) {
  const window = {location: {href: 'https://example.com' + path}, localStorage};
  const document = {documentElement: {}};
  vm.runInNewContext(source, {URL, window, document});
  assert.equal(window.PSLocale.lang, document.documentElement.lang);
  return window.PSLocale;
}
assert.equal(open('/app/').lang, 'ru');
const english = open('/app/?lang=en&go=orders');
assert.equal(english.t('Загрузить', 'Upload'), 'Upload');
assert.equal(english.switchUrl('ru'), 'https://example.com/app/?lang=ru&go=orders');
assert.equal(open('/app/desk/#/orders').lang, 'en');
assert.equal(open('/app/desk/#/orders').switchUrl('ru'), 'https://example.com/app/desk/?lang=ru#/orders');
assert.equal(open('/app/?lang=de').lang, 'en');
assert.equal(open('/app/?lang=ru').t('Загрузить', 'Upload'), 'Загрузить');
assert.equal(open('/app/desk/').lang, 'ru');
assert.equal(open('/app/?lang=en', {getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); }}).lang, 'en');
"""
    completed = subprocess.run([node, "-e", script, str(WEB / "locale.js")], capture_output=True, timeout=10)
    assert completed.returncode == 0, completed.stderr.decode("utf-8", errors="replace")
