#!/usr/bin/env node
/* test_provenance_sources.mjs: the provenance line counts only the story's sources, not its licence, its own site's pages or the site's repository.   node newsroom/build/tests/test_provenance_sources.mjs */
import { isSource } from '../features/data-provenance.mjs'
let bad = 0
const t = (what, got, want) => { if (got !== want) { bad++; console.error(`FAIL ${what}: ${got}, want ${want}`) } }
const L = 'https://creativecommons.org/licenses/by/4.0/'
t('a government page is a source', isSource('https://portugal.gov.pt/en/news', L), true)
t('another repository is a source', isSource('https://github.com/other/repo', L), true)
t('the licence is not', isSource(L, L), false)
t('the licence without its slash is not', isSource('https://creativecommons.org/licenses/by/4.0', L), false)
t('any Creative Commons page is not', isSource('https://creativecommons.org/licenses/by-sa/4.0/', L), false)
t('the site\'s repository is not', isSource('https://github.com/PrompTugal/PrompTugal__News__Website', L), false)
t('the site\'s own page is not', isSource('https://promptugal.news/design/x.png', L), false)
t('a subdomain of the site is not', isSource('https://data.promptugal.news/sources/x/', L), false)
t('a look-alike host is a source', isSource('https://notpromptugal.news.example.com/x', L), true)
t('not an address: not a source', isSource('not a url', L), false)
if (bad) process.exit(1); console.log('ok test_provenance_sources')
