const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { test } = require('node:test');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function(request, ...args) { return resolve.call(this, request.startsWith('@/') ? path.join(root, request.slice(2)) : request, ...args); };
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText, filename);
const {locales,siteOrigin} = require('../lib/i18n/locales.ts');
const {allPages,pagePath,resolvePage,parsePublicPath,languageAlternates} = require('../lib/i18n/routes.ts');
const {pageMetadata} = require('../lib/i18n/seo.ts');
const {dictionary} = require('../lib/i18n/dictionary.ts');
const {methodCopy,methodIds} = require('../lib/i18n/methods.ts');
const {localizedContent} = require('../lib/i18n/content.ts');
const {manufacturingMethods,methodPath} = require('../lib/manufacturing.ts');
const {projects,getProject} = require('../lib/projects.ts');
const {industries} = require('../lib/industries.ts');
const {portfolioCategories,getPortfolioImageSrc,conceptCollections} = require('../lib/content.ts');
const {targetCountries,countryOptions} = require('../lib/i18n/countries.ts');
const {countryPages} = require('../lib/i18n/country-pages.ts');
const {initialEnquiry} = require('../lib/enquiry.ts');
const {POST} = require('../app/api/contact/route.ts');
const {middleware} = require('../middleware.ts');
const {NextRequest} = require('next/server');

test('six complete dictionaries, technical content and portfolio assets', () => {
  const keys = Object.keys(dictionary('en')).sort();
  assert.equal(new Set(targetCountries).size,24);
  assert.equal(countryPages.length,0,'Do not publish speculative country pages');
  for (const locale of locales) {
    const t = dictionary(locale), content = localizedContent(locale);
    assert.deepEqual(Object.keys(t).sort(),keys);
    assert.ok(Object.values(t).every(value=>typeof value==='string'&&value.trim()));
    assert.equal(countryOptions(locale).length,249);
    for (const id of methodIds) {
      const copy=methodCopy(locale,id);
      for(const key of ['title','intro','summary','cost','detail','mechanical','weight','environment','volume','finish']) assert.ok(copy[key],`${locale}/${id}/${key}`);
      for(const key of ['steps','uses','drivers','limits']) assert.ok(copy[key].length,`${locale}/${id}/${key}`);
    }
    assert.equal(methodCopy(locale,'carbon').processes.length,3);
    for (const industry of industries) {
      const copy = content.industries[industry.slug];
      assert.equal(copy.applications.length, 2, `${locale}/${industry.slug}/applications`);
      assert.equal(copy.checklist.length, 3, `${locale}/${industry.slug}/checklist`);
      assert.ok(copy.applications.every(item => item.title.trim() && item.description.trim()));
      assert.ok(copy.checklist.every(item => item.trim()));
      if (locale !== 'en') assert.notEqual(copy.applications[0].description, localizedContent('en').industries[industry.slug].applications[0].description);
    }
    for(const project of projects) {
      const copy = content.projects[project.id];
      assert.ok(copy?.description);
      assert.ok(copy.details?.length >= 2, `${locale}/${project.id}/details`);
      assert.equal(copy.briefChecklist?.length, 3, `${locale}/${project.id}/briefChecklist`);
    }
    assert.notEqual(pageMetadata(locale, {kind:'services'}).description, pageMetadata(locale, {kind:'compare'}).description);
    for(const category of portfolioCategories.filter(c=>c.published!==false)) assert.ok(content.archives[category.slug]?.title);
    if(locale!=='en') assert.notEqual(t.hero_intro,dictionary('en').hero_intro);
  }
  for (const c of portfolioCategories.filter(c=>c.published!==false)) for(const image of c.images) assert.ok(fs.existsSync(path.join(root,'public',getPortfolioImageSrc(image))),getPortfolioImageSrc(image));
  for(const c of conceptCollections) for(const image of [c.image,...(c.galleryImages||[]).map(i=>i.src)].filter(Boolean)) assert.ok(fs.existsSync(path.join(root,'public',image)),image);
});

test('all localized contact links are measured independently of button wording',()=>{
  const {conversionForHref}=require('../lib/conversion-events.ts');
  for(const locale of locales) {
    const contact=pagePath(locale,{kind:'contact'});
    for(const suffix of ['', '#brief', '?selected=sculptural-reception-interior#brief']) {
      assert.equal(conversionForHref(contact+suffix,siteOrigin+'/en'),'start_project_click');
    }
    assert.equal(conversionForHref(pagePath(locale,{kind:'home'}),siteOrigin),null);
  }
  assert.equal(conversionForHref('mailto:info@ardicdf.com',siteOrigin),'email_click');
  assert.equal(conversionForHref('https://wa.me/905436268969',siteOrigin),'whatsapp_click');
  assert.equal(conversionForHref('https://other.example/contact',siteOrigin),null);
  assert.equal(conversionForHref('/en/contact-details',siteOrigin),null);
  for(const anchor of ['', '#main-content', '?method=carbon']) assert.equal(conversionForHref(anchor,siteOrigin+'/de/contact'),null);
});

test('reception project has complete localized evidence, valid routes and enquiry selection',()=>{
  const id='sculptural-reception-interior', project=projects.find(p=>p.id===id);
  const {parseSelectedProjects}=require('../lib/projects.ts');
  const delivery=require('../lib/i18n/messages/delivery.json');
  assert.equal(project.gallery.length,3);
  for(const item of project.gallery) assert.ok(fs.existsSync(path.join(root,'public',item.src)));
  assert.deepEqual(parseSelectedProjects(id),[id]);
  for(const locale of locales) {
    const copy=localizedContent(locale).projects[id];
    assert.equal(copy.gallery.length,3);assert.equal(copy.facts.length,3);assert.ok(copy.note);
    assert.equal(delivery[locale].steps.length,6);assert.equal(delivery[locale].faqs.length,4);
    const page={kind:'project',id};
    assert.deepEqual(parsePublicPath(pagePath(locale,page)).page,page);
    assert.equal(pageMetadata(locale,page).openGraph.images[0].url,siteOrigin+project.image);
    const hero=projects.find(p=>p.id==='modular-artificial-rock-concert-environment');
    assert.equal(pageMetadata(locale,{kind:'home'}).openGraph.images[0].url,siteOrigin+hero.image);
  }
});

test('canonical URLs and reciprocal language alternates resolve to equivalent pages',()=>{
  const urls=new Set();
  for(const locale of locales) for(const page of allPages) {
    const url=pagePath(locale,page); assert.ok(!urls.has(url),url);urls.add(url);
    const slug=url.split('/').filter(Boolean);if(slug[0]===locale)slug.shift();
    assert.deepEqual(resolvePage(locale,slug),page,url);
    const meta=pageMetadata(locale,page);
    assert.equal(meta.alternates.canonical,siteOrigin+url);
    const regional = !['contact','selection'].includes(page.kind);
    assert.equal(Object.keys(meta.alternates.languages).length, regional ? 8 : 7);
    if (regional) assert.equal(meta.alternates.languages['tr-TR'], 'https://www.ardicdf.com.tr' + (pagePath('tr',page).slice(3)||'/'));
    for(const target of locales) assert.equal(meta.alternates.languages[target],siteOrigin+pagePath(target,page));
    assert.equal(meta.alternates.languages['x-default'],siteOrigin+pagePath('en',page));
    assert.ok(meta.title&&meta.description);
  }
  assert.equal(urls.size,300);
  for(const m of manufacturingMethods) {
    assert.equal(pagePath('tr',{kind:'method',id:m.id}),'/tr'+methodPath(m,'tr'));
    assert.equal(pagePath('en',{kind:'method',id:m.id}),'/en'+methodPath(m,'en'));
  }
});

test('language changes preserve validated comparison and enquiry context in every locale',()=>{
  const {languagePath}=require('../lib/i18n/navigation.ts');
  const selected='sculptural-reception-interior';
  for(const locale of locales) {
    const comparison=new URL(languagePath('/en/compare',locale,new URLSearchParams('left=carbon&right=epoxy')),siteOrigin);
    assert.equal(comparison.pathname,pagePath(locale,{kind:'compare'}));
    assert.equal(comparison.searchParams.get('left'),'carbon');
    assert.equal(comparison.searchParams.get('right'),'epoxy');
    const brief=new URL(languagePath('/en/contact',locale,new URLSearchParams(`method=wood&alternative=printing&selected=${selected},unknown&industry=events-exhibitions&email=private@example.com`),'#brief'),siteOrigin);
    assert.equal(brief.pathname,pagePath(locale,{kind:'contact'}));
    assert.equal(brief.searchParams.get('method'),'wood');
    assert.equal(brief.searchParams.get('alternative'),'printing');
    assert.equal(brief.searchParams.get('selected'),selected);
    assert.equal(brief.searchParams.get('industry'),'events-exhibitions');
    assert.equal(brief.searchParams.has('email'),false);
    assert.equal(brief.hash,'#brief');
  }
  assert.equal(languagePath('/en/contact','de',new URLSearchParams('method=constructor&alternative=__proto__&selected=missing&industry=unknown'),'#private'),'/de/contact');
});

test('partial or invalid comparison links always show two real, distinct methods',()=>{
  const {comparisonFromQuery,methodFromQuery}=require('../lib/i18n/navigation.ts');
  for(const [query,expected] of [
    ['',{left:'foam',right:'printing'}],
    ['left=printing',{left:'printing',right:'foam'}],
    ['right=foam',{left:'printing',right:'foam'}],
    ['left=carbon&right=carbon',{left:'carbon',right:'printing'}],
    ['left=wood&right=epoxy',{left:'wood',right:'epoxy'}],
    ['left=constructor&right=__proto__',{left:'foam',right:'printing'}]
  ]) assert.deepEqual(comparisonFromQuery(new URLSearchParams(query)),expected,query);
  for(const value of [null,'','unknown','constructor','__proto__','toString'])assert.equal(methodFromQuery(value),undefined);
  for(const id of methodIds)assert.equal(methodFromQuery(id),id);
});

test('sitemap URLs are final and indexable; utility pages retain readable noindex',async t=>{
  const originalEnv=process.env.VERCEL_ENV;
  t.after(()=>{if(originalEnv===undefined)delete process.env.VERCEL_ENV;else process.env.VERCEL_ENV=originalEnv;});
  const sitemap=require('../app/sitemap.ts').default;
  const robots=require('../app/robots.ts').default;
  process.env.VERCEL_ENV='production';
  const entries=sitemap();
  assert.equal(entries.length,294);
  const urls=new Set(entries.map(entry=>entry.url));
  assert.equal(urls.size,entries.length);
  for(const entry of entries) {
    const pathname=new URL(entry.url).pathname;
    const {locale,page}=parsePublicPath(pathname);
    assert.ok(page,pathname);
    assert.equal(pageMetadata(locale,page).robots.index,true,pathname);
    assert.equal(pageMetadata(locale,page).alternates.canonical,entry.url,pathname);
    const response=middleware(new NextRequest(entry.url));
    assert.equal(response.status,200,pathname);
    assert.equal(response.headers.get('location'),null,pathname);
    assert.deepEqual(entry.alternates.languages,pageMetadata(locale,page).alternates.languages);
    for (const [key,alternate] of Object.entries(entry.alternates.languages)) {
      if (key === 'tr-TR') assert.equal(new URL(alternate).origin, 'https://www.ardicdf.com.tr');
      else assert.ok(urls.has(alternate),alternate);
    }
  }
  assert.ok(!robots().rules.disallow.includes('/review.html'));
  const {default:config}=await import('../next.config.mjs');
  const reviewHeader=(await config.headers()).find(rule=>rule.source==='/review.html');
  assert.ok(reviewHeader.headers.some(header=>header.key==='X-Robots-Tag'&&header.value.includes('noindex')));
  for(const locale of locales) {
    const selection={kind:'selection'};
    assert.equal(pageMetadata(locale,selection).robots.index,false);
    assert.ok(!urls.has(siteOrigin+pagePath(locale,selection)));
  }
  assert.ok(!urls.has(siteOrigin+'/'));
  process.env.VERCEL_ENV='preview';
  assert.deepEqual(robots().rules.disallow,['/']);
  assert.equal(pageMetadata('en',{kind:'home'}).robots.index,false);
});

test('English entry preserves queries and Turkish pages remain directly accessible',()=>{
  function route(pathname,host=siteOrigin){return middleware(new NextRequest(host+pathname));}
  assert.equal(route('/').status,308);
  assert.equal(route('/?utm_source=event').headers.get('location'),siteOrigin+'/en?utm_source=event');
  assert.equal(route('/en').headers.get('location'),null);
  assert.equal(route('/tr').headers.get('location'),null);
  assert.equal(route('/tr').headers.get('x-middleware-rewrite'),null);
  assert.equal(pagePath('tr',{kind:'home'}),'/tr');
  assert.deepEqual(parsePublicPath('/'),{locale:'en',page:{kind:'home'}});
  assert.deepEqual(parsePublicPath('/tr'),{locale:'tr',page:{kind:'home'}});
  assert.equal(route('/contact?method=carbon').headers.get('location'),siteOrigin+'/en/contact?method=carbon');
  assert.equal(route('/manufacturing/carbon-fiber?x=1').headers.get('location'),siteOrigin+'/en/manufacturing/carbon-fiber?x=1');
  assert.equal(route('/en/live').headers.get('location'),siteOrigin+'/en/fabrication');
  assert.equal(route('/live').headers.get('location'),siteOrigin+'/en/fabrication');
  assert.equal(route('/ar/references').headers.get('location'),siteOrigin+'/ar/works');
  assert.equal(route('/services/composite-fabrication').headers.get('location'),siteOrigin+'/en/manufacturing/fiberglass-grp');
  assert.equal(route('/tr/imalat/epoksi-recine-dokum').headers.get('location'),null);
  assert.equal(route('/contact?method=epoxy','https://www.ardicdf.com.tr').headers.get('location'),null);
  assert.equal(resolvePage('ar',['qa']),undefined);
});

test('all languages share one verified notification path and localize customer replies and errors',async t=>{
  const originalFetch=global.fetch,originalEnv={...process.env};
  t.after(()=>{global.fetch=originalFetch;process.env=originalEnv;});
  process.env.RESEND_API_KEY='mock';process.env.TURNSTILE_SECRET_KEY='mock';process.env.CONTACT_NOTIFICATION_EMAIL='team@example.com';process.env.RESEND_FROM_EMAIL='ARDIÇ <projects@ardicdf.com>';
  for(const language of locales) await t.test(language,async()=>{
    const calls=[];
    global.fetch=async(url,options)=>{calls.push({url,options});return Response.json(url.includes('siteverify')?{success:true}:{id:'mock'});};
    const payload={...initialEnquiry,language,country:'QA',fullName:'Example Client',email:'client@example.com',message:'Complete cabinet, 200 × 80 × 40 cm.',targetDeliveryDate:'2027-02-15',intendedUse:'Indoor <display> & visitor area',budgetRange:'15000–20000 EUR',projectType:methodCopy(language,'wood').title,turnstileToken:'mock',selectedProjects:[projects[0].id]};
    const request=data=>new Request(siteOrigin+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json','X-ARDIC-Language':language},body:JSON.stringify(data)});
    const response=await POST(request(payload)); assert.equal(response.status,200);assert.equal(calls.length,3);
    const team=JSON.parse(calls[1].options.body),client=JSON.parse(calls[2].options.body);
    assert.equal(team.to,'team@example.com');assert.match(team.text,/QA/);assert.ok(team.text.includes('('+language+')'));
    assert.ok(team.text.includes(siteOrigin+pagePath(language,{kind:'project',id:projects[0].id})));
    for (const field of ['targetDeliveryDate', 'intendedUse', 'budgetRange']) assert.ok(team.text.includes(payload[field]), `${language}/${field}`);
    assert.ok(team.html.includes('Indoor &lt;display&gt; &amp; visitor area'));
    assert.ok(!team.html.includes('<display>'));
    assert.ok(client.subject.includes(dictionary(language).confirmation_subject));
    assert.ok(client.html.includes(`lang="${language}"`));assert.ok(client.html.includes(`dir="${language==='ar'?'rtl':'ltr'}"`));assert.equal(client.attachments,undefined);
    calls.length=0;
    const invalid=await POST(request({...payload,country:'',email:'invalid'}));assert.equal(invalid.status,400);const body=await invalid.json();assert.equal(body.fields.country,dictionary(language).error_required);assert.equal(body.fields.email,dictionary(language).error_email);assert.equal(calls.length,0);
    const malformed=await POST(new Request(siteOrigin+'/api/contact',{method:'POST',headers:{'X-ARDIC-Language':language},body:'broken'}));assert.equal((await malformed.json()).error,dictionary(language).error_request);
  });
});

test('customer confirmation waits for a branded sender without blocking the team enquiry',async t=>{
  const originalFetch=global.fetch,originalEnv={...process.env};
  t.after(()=>{global.fetch=originalFetch;process.env=originalEnv;});
  process.env.RESEND_API_KEY='mock';process.env.TURNSTILE_SECRET_KEY='mock';process.env.CONTACT_NOTIFICATION_EMAIL='team@example.com';delete process.env.RESEND_FROM_EMAIL;
  const calls=[];
  global.fetch=async(url,options)=>{calls.push({url,options});return Response.json(url.includes('siteverify')?{success:true}:{id:'mock'});};
  const language='en';
  const payload={...initialEnquiry,language,country:'DE',fullName:'Example Client',email:'client@example.com',message:'Custom reception counter.',projectType:methodCopy(language,'wood').title,turnstileToken:'mock'};
  const response=await POST(new Request(siteOrigin+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json','X-ARDIC-Language':language},body:JSON.stringify(payload)}));
  assert.equal(response.status,200);const body=await response.json();assert.equal(body.confirmationSent,false);assert.equal(calls.length,2);
  assert.equal(JSON.parse(calls[1].options.body).to,'team@example.com');
});

test('FARMASI gallery, translations, enquiry selection and sharing metadata stay in sync',()=>{
  const project=projects.find(p=>p.id==='farmasi-boss-trip');
  assert.equal(project.gallery.length,3);
  assert.equal(new Set(project.gallery.map(image=>image.src)).size,3);
  assert.equal(project.gallery[0].src,project.image);
  for(const image of project.gallery) {
    assert.ok(fs.existsSync(path.join(root,'public',image.src)),image.src);
    assert.ok(image.width>0&&image.height>0);
  }
  for(const locale of locales) {
    const copy=localizedContent(locale).projects[project.id];
    assert.equal(copy.gallery.length,project.gallery.length);
    assert.ok(copy.note&&copy.details.length>=2);
    for(const image of copy.gallery) assert.ok(image.alt&&image.caption);
    const meta=pageMetadata(locale,{kind:'project',id:project.id});
    assert.equal(meta.openGraph.images[0].url,siteOrigin+project.image);
    assert.equal(meta.twitter.images[0],siteOrigin+project.image);
  }
  const {parseSelectedProjects}=require('../lib/projects.ts');
  assert.deepEqual(parseSelectedProjects(project.id),[project.id]);
});


test('gallery includes published images once, labels concepts and localizes routes', () => {
  const {galleryImages} = require('../lib/photo-gallery.ts');
  const aliases = require('../lib/gallery-image-aliases.json');
  const crypto = require('node:crypto');
  const baseline = galleryImages('en');
  const hashes = baseline.map(image => crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'public',image.src))).digest('hex'));
  assert.equal(new Set(hashes).size, hashes.length, 'No byte-identical photographs should repeat');
  const canonical = src => aliases[src] || src;
  const sourcePaths = new Set(baseline.map(image=>image.src));
  for (const src of require('../lib/site-showcase.ts').concertDetailImages) assert.ok(sourcePaths.has(canonical(src)),src);
  for (const p of projects) for (const src of [p.image,...(p.gallery || []).map(i=>i.src)]) assert.ok(sourcePaths.has(canonical(src)),src);
  for (const c of portfolioCategories.filter(c=>c.published!==false)) for (const image of c.images) assert.ok(sourcePaths.has(canonical(getPortfolioImageSrc(image))));
  for (const c of conceptCollections) for (const src of [c.image,...(c.galleryImages || []).map(i=>i.src)].filter(Boolean)) assert.equal(baseline.find(i=>i.src===canonical(src)).concept,true);
  for (const locale of locales) {
    const images=galleryImages(locale);
    assert.deepEqual(images.map(i=>i.src),baseline.map(i=>i.src));
    assert.ok(images.every(i=>i.title && i.src.startsWith('/')));
    assert.equal(resolvePage(locale,['gallery']).kind,'gallery');
    assert.ok(pageMetadata(locale,{kind:'gallery'}).description);
  }
});

test('new collections preserve localized enquiry context and include all supplied media', () => {
  const {epoxyImages,galleryImages}=require('../lib/photo-gallery.ts');
  for (const locale of locales) {
    const items=epoxyImages(locale);
    assert.equal(items.length,34);
    assert.equal(new Set(items.map(item=>item.category)).size,5);
    const full=new Set(galleryImages(locale).map(item=>item.src));
    for(const item of items) {
      assert.ok(item.title.trim()); assert.ok(full.has(item.src));
      assert.equal(parsePublicPath(item.href).page.id,'epoxy-wood-collection');
      const enquiry=new URL(item.enquiryHref,siteOrigin);
      assert.equal(enquiry.searchParams.get('method'),'epoxy');
      assert.equal(enquiry.searchParams.get('project'),'epoxy-wood-collection');
      assert.equal(enquiry.searchParams.has('selected'),false);
    }
    const mascot=localizedContent(locale).projects['astronaut-monkey-mascot'];
    assert.equal(mascot.gallery.length,2);
    assert.ok(mascot.gallery.every(item=>item.alt&&item.caption));
    for(const id of ['astronaut-monkey-mascot','epoxy-wood-collection']) {
      assert.equal(resolvePage(locale,['works',id]).id,id);
      assert.equal(pageMetadata(locale,{kind:'project',id}).openGraph.images[0].url,siteOrigin+getProject(id).image);
    }
  }
  for(let i=1;i<=4;i++)for(const extension of ['mp4','webp'])assert.ok(fs.existsSync(path.join(root,`public/works/astronaut-monkey-mascot/detail-${i}.${extension}`)));
});

test('gallery topics cover the published catalogue and its image sitemap in every language', async () => {
  const { galleryImages, galleryFilters } = require('../lib/photo-gallery.ts');
  const xml = await require('../app/portfolio-images.xml/route.ts').GET().text();
  for (const locale of locales) {
    const images = galleryImages(locale);
    const topics = galleryFilters(locale).filter(item => item.id !== 'all').map(item => item.id);
    assert.deepEqual(new Set(images.map(image => image.category)), new Set(topics));
    assert.ok(images.every(image => image.concept === (image.category === 'concepts')));

    const gallery = siteOrigin + pagePath(locale, { kind: 'gallery' });
    const record = xml.split('<url><loc>' + gallery + '</loc>')[1].split('</url>')[0];
    for (const image of images) assert.ok(record.includes('<image:loc>' + new URL(image.src, siteOrigin).href + '</image:loc>'), image.src);
    for (const project of projects) {
      const page = siteOrigin + pagePath(locale, { kind: 'project', id: project.id });
      const entry = xml.split('<url><loc>' + page + '</loc>')[1].split('</url>')[0];
      assert.ok(entry.includes('<image:loc>' + new URL(project.image, siteOrigin).href + '</image:loc>'));
    }
  }
});

test('a quote from one project keeps its reference distinct from an explicitly shared selection', () => {
  const { projectEnquiryPath, languagePath } = require('../lib/i18n/navigation.ts');
  const id = 'xps-topographic-relief';
  const url = new URL(projectEnquiryPath('en', id), siteOrigin);
  assert.equal(url.searchParams.get('project'), id);
  assert.equal(url.searchParams.has('selected'), false);
  url.searchParams.set('selected', 'plaster-wall-relief,unknown');
  for (const locale of locales) {
    const translated = new URL(languagePath(url.pathname, locale, url.searchParams, url.hash), siteOrigin);
    assert.equal(translated.searchParams.get('project'), id);
    assert.equal(translated.searchParams.get('selected'), 'plaster-wall-relief');
    assert.equal(translated.hash, '#brief');
    assert.equal(languagePath(url.pathname, locale, new URLSearchParams('project=unknown')), '/' + locale + '/contact');
  }
});

test('both relief cases have localized image captions, canonicals and sitemap image entries', async () => {
  const sitemap = require('../app/sitemap.ts').default();
  const { galleryImages } = require('../lib/photo-gallery.ts');
  const imageSitemap = await require('../app/portfolio-images.xml/route.ts').GET().text();
  const robots = require('../app/robots.ts').default;
  assert.ok(robots().sitemap.includes(siteOrigin + '/portfolio-images.xml'));
  const ids = ['plaster-wall-relief', 'xps-topographic-relief'];
  for (const locale of locales) {
    for (const id of ids) {
      const project = getProject(id);
      const copy = localizedContent(locale).projects[id];
      const page = { kind: 'project', id };
      const pathname = pagePath(locale, page);
      assert.deepEqual(resolvePage(locale, pathname.split('/').slice(2)), page);
      assert.equal(pageMetadata(locale, page).alternates.canonical, siteOrigin + pathname);
      assert.equal(copy.gallery.length, 2);
      assert.ok(copy.gallery.every(photo => photo.alt.trim() && photo.caption.trim()));
      assert.ok(copy.facts.length >= 2);
      const entry = sitemap.find(item => item.url === siteOrigin + pathname);
      assert.ok(entry);
      const expectedImages = project.gallery.map(item => '<image:image><image:loc>' + siteOrigin + item.src + '</image:loc></image:image>').join('');
      assert.ok(imageSitemap.includes('<url><loc>' + entry.url + '</loc>' + expectedImages + '</url>'));
      for (const { src } of project.gallery) {
        assert.ok(fs.existsSync(path.join(root, 'public', src)));
        assert.ok(galleryImages(locale).some(item => item.src === src && item.href === pathname));
      }
    }
  }
});

test('fiberglass sculpture offering is crawlable in each locale and keeps old sector redirects', () => {
  const {fiberglassSculptureId}=require('../lib/i18n/routes.ts');
  const {visibilityCopy}=require('../lib/i18n/visibility-services.ts');
  const sitemap=require('../app/sitemap.ts').default();
  const page={kind:'service',id:fiberglassSculptureId};
  for(const locale of locales) {
    const url=pagePath(locale,page);
    assert.deepEqual(parsePublicPath(url).page,page);
    assert.equal(pageMetadata(locale,page).description,visibilityCopy[locale].desc);
    assert.ok(sitemap.some(item=>item.url===siteOrigin+url && item.lastModified==='2026-12-29'));
    const current=middleware(new NextRequest(siteOrigin+url));
    assert.equal(current.status,200);
    assert.equal(current.headers.get('x-middleware-next'),'1');
    const content=visibilityCopy[locale];
    assert.ok(content.copy.length===3&&content.sc.length===2&&content.th.length===2&&content.rel.length>40);
  }
  for(const [from,to] of [
    ['/services/scenic-fabrication','/en/services/scenic-fabrication'],
    ['/en/services/themed-environment-fabrication','/en/industries/museums-themed-attractions'],
    ['/services/fiberglass-sculpture','/en/services/fiberglass-sculpture']
  ]) {
    const redirected=middleware(new NextRequest(siteOrigin+from));
    assert.equal(redirected.status,308);
    assert.equal(redirected.headers.get('location'),siteOrigin+to);
  }
});

test('European delivery guides link to genuine sectors with matching metadata and imagery', () => {
  const { europeanGuide } = require('../lib/i18n/europe.ts');
  const { pageStructuredData } = require('../lib/i18n/structured-data.ts');
  for (const [locale, region] of [['en','Europe'], ['de','Europa'], ['fr','Europe']]) {
    const guide = europeanGuide(locale);
    const home = pageMetadata(locale, { kind: 'home' });
    const planning = pageMetadata(locale, { kind: 'planning' });
    assert.ok(home.title.includes(region));
    assert.equal(home.description, guide.meta);
    assert.ok(planning.title.startsWith(guide.title));
    assert.ok(guide.examples.length >= 3);
    for (const { industry } of guide.examples) {
      assert.ok(industries.some(item => item.slug === industry));
    }
    for (const sector of industries) {
      const page = { kind: 'industry', id: sector.slug };
      const meta = pageMetadata(locale, page);
      const [service, trail] = pageStructuredData(locale, page)['@graph'];
      assert.equal(service['@type'], 'Service');
      assert.equal(service.serviceType, localizedContent(locale).industries[sector.slug].title);
      assert.equal(service.image, meta.openGraph.images[0].url);
      assert.equal(service.image, siteOrigin + sector.image);
      assert.equal(service.url, meta.alternates.canonical);
      assert.equal(trail.itemListElement[1].item, siteOrigin + '/' + locale + '/industries');
      assert.equal(trail.itemListElement[2].item, service.url);
    }
  }
});

test('commission routes, service schema, brief and inventory in all editions', () => {
  const {serviceIds} = require('../lib/i18n/routes.ts');
  const {languagePath} = require('../lib/i18n/navigation.ts');
  const {serviceInfo, commissions, featuredCases} = require('../lib/i18n/commissions.ts');
  const {printerFleet} = require('../lib/i18n/equipment.ts');
  const {pageStructuredData} = require('../lib/i18n/structured-data.ts');
  assert.equal(printerFleet.reduce((total, row) => total + row.count, 0), 15);
  assert.deepEqual(printerFleet.map(x => x.count), [1,3,6,4,1]);
  assert.equal(printerFleet.find(x => x.name === 'Anycubic').size, '40 × 40');
  for (const locale of locales) {
    const c = commissions(locale);
    assert.equal(c.rockPhotos.length, 7);
    assert.equal(new Set(c.options).size, 8);
    assert.ok(c.options.every(s => s.length <= 120));
    const titles = new Set();
    for (const id of serviceIds) {
      const page = {kind:'service', id};
      const data = serviceInfo(locale, id);
      const [service, trail] = pageStructuredData(locale,page)['@graph'];
      assert.equal(data.sections.length,3);
      assert.equal(service['@type'],'Service');
      assert.ok(service.provider['@id'].endsWith('#organization'));
      assert.equal(service.name,data.title);
      assert.equal(trail.itemListElement.at(-1).item, siteOrigin+pagePath(locale,page));
      assert.ok(fs.existsSync(path.join(root,'public',new URL(service.image).pathname)));
      const params = new URLSearchParams({service:id, email:'private@example.org'});
      assert.equal(languagePath('/en/contact',locale,params,'#brief'),'/'+locale+'/contact?service='+id+'#brief');
      titles.add(data.title);
    }
    assert.equal(titles.size,3);
    for (const id of featuredCases) {
      const copy = localizedContent(locale).projects[id];
      assert.ok(copy.facts.length >= 3 && copy.facts.every(row => row.label && row.value));
    }
  }
  for (const slug of ['unlisted','scenic-fabrication/unknown','composite-fabrication/unknown','constructor']) {
    assert.equal(middleware(new NextRequest(siteOrigin+'/en/services/'+slug)).status,404);
  }
});

test('moved assets have a single, real target and service redirects keep the Turkish intent',async()=>{
  const {portfolioRedirects, turkishServices}=await import('../lib/portfolio-redirects.mjs');
  const {default:config}=await import('../next.config.mjs');
  const redirects=await config.redirects();
  for(const {source,destination} of portfolioRedirects){
    assert.ok(fs.existsSync(path.join(root,'public',destination)),destination);
    assert.ok(!fs.existsSync(path.join(root,'public',source)),source);
    assert.equal(redirects.filter(row=>row.source===source&&row.permanent).length,1);
  }
  for(const [source,slug] of Object.entries(turkishServices)){
    for(const from of [source,'/tr'+source]) {
      const row=redirects.find(row=>row.source===from);
      assert.equal(row.destination,'/tr'+slug);
      assert.ok(resolvePage('tr',slug.slice(1).split('/')));
    }
  }
});
