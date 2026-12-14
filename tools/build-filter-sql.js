/* Writes supabase/023_content_filter.sql from the member text check in index.html, so the databases and the page refuse the same things.
   Run it after changing the rules (the TXT block in index.html), then run the new SQL in both Supabase projects.
     node tools/build-filter-sql.js          write the SQL
     node tools/build-filter-sql.js --show   print the rules in plain text (the page keeps the word lists in rot13) */
const fs = require("fs"), path = require("path"), L = require("./filter-lib.js");
const ROOT = path.join(__dirname, ".."), T = L.load(path.join(ROOT, "index.html")), R = L.rules(T);
if (process.argv.includes("--show")) {
  console.log("links:\n  " + R.link.split("|(?=\\(|\\[)").join("\n  ") + "\nwords:\n  " + R.words.join("\n  ") + "\nphrases: " + R.phrase + "\nallowed: " + R.except);
  process.exit(0);
}
/* SQL string literal (standard_conforming_strings is on in Supabase). A $$ inside one (the test word a$$hole) is split into 'a$' || '$hole':
   the SQL editor and some connectors cut scripts at a bare $$, whatever quotes it sits in */
const q = s => "'" + s.replace(/'/g, "''").replace(/\$\$/g, () => "$' || '$") + "'";                     // SQL string literal (standard_conforming_strings is on in Supabase)
for (const s of [...L.PASS, ...L.LINKS, ...L.WORDS]) if (T.problem(s) !== (L.PASS.includes(s) ? null : L.LINKS.includes(s) ? "link" : "word"))
  throw new Error("the page check fails its own test: " + JSON.stringify(s) + " (run node tools/check.js)");

/* member text fields: table, column, links refused?, what happens when it fails, which writes */
const FIELDS = [
  ["profiles", "display_name", "links", "new family", "insert"],   // a bad name at sign-up becomes "New family" (a refusal there fails the whole sign-up)
  ["profiles", "display_name", "links", "refuse", "update"],
  ["trips", "note", "links", "refuse", "both"],
  ["trip_messages", "body", "links", "refuse", "both"],
  ["place_tips", "body", "links", "refuse", "both"],
  ["friend_groups", "name", "links", "refuse", "both"],
  ["talk_posts", "body", "links", "refuse", "both"],               // posting is off since update 17; this covers it if it ever comes back
  ["chat_reports", "reason", "links", "blank", "both"],            // the report still goes through, without the note
  ["friend_messages", "body", "links", "refuse", "both"],          // friend chat (update 28 adds these two triggers too)
  ["friend_message_reports", "reason", "links", "blank", "both"],
  ["team_notes", "body", "words", "refuse", "both"],               // organizers only: links are allowed there (the board makes them clickable)
];

const sql = `-- Free Afternoons update 23: member text filter. Built by tools/build-filter-sql.js from the page's own check; don't edit by hand.
-- rules fingerprint: ${R.print}
-- Run in BOTH projects (Maine and Central Alberta): SQL Editor > New query > paste all of this > Run.
-- It runs as one transaction: if anything fails, nothing changes. Safe to run twice.
-- Refuses links and web addresses (example.com, www., "dot com", spaced-out tricks) and curse and sexual words (whole words only,
-- so Middlesex, Cockburn, Dickey and Scunthorpe pass) in everything members write. Existing rows are left as they are;
-- a count of any that wouldn't pass now shows under Messages. Tables a project doesn't have are skipped, with a note.
begin;

-- 1. The check itself: null when the text is fine, 'link' or 'word' when it isn't. Same steps as the page's TXT.problem.
create or replace function private.text_problem(t text, links boolean default true) returns text
language plpgsql immutable set search_path = '' as $fa$
declare
  link_re   constant text := ${q(R.link)};
  word_re   constant text := ${q(R.word)};
  phrase_re constant text := ${q(R.phrase)};
  except_re constant text := ${q(R.except)};
  s text; tok text; run text := ''; n int := 0;
begin
  if t is null then return null; end if;
  s := lower(t);
  s := regexp_replace(s, '[\\u200b-\\u200d\\u2060\\ufeff\\u00ad]', '', 'g');           -- invisible characters
  s := regexp_replace(s, '[\\uff0e\\u3002\\uff61\\u2024]', '.', 'g');                -- look-alike dots
  s := regexp_replace(s, '[\\s\\u00a0]+', ' ', 'g');
  s := regexp_replace(s, '(\\(|\\[|\\{) ?(\\.|dot) ?(\\)|\\]|\\})', '.', 'g');        -- example(dot)com, example[.]com
  if btrim(s) = '' then return null; end if;
  if links and s ~ link_re then return 'link'; end if;
  s := regexp_replace(s, except_re, ' ', 'g');                                  -- pussy willows, cock pheasant and the like
  if s ~ phrase_re then return 'word'; end if;
  -- whole words, after undoing look-alike characters (sh!t, a$s); runs of single letters (f u c k, s.e.x) are joined and checked too
  foreach tok in array regexp_split_to_array(s, '[^a-z0-9@$!*]+') || array['']::text[] loop
    tok := regexp_replace(tok, '^[!*]+|[!*]+$', '', 'g');
    if tok ~ '[a-z]' then tok := translate(tok, '@$013457!', 'asoieasti'); end if;
    if tok <> '' and tok ~ word_re then return 'word'; end if;
    if char_length(tok) = 1 then run := run || tok; n := n + 1;
    else
      if n >= 3 and translate(run, '@$013457!', 'asoieasti') ~ word_re then return 'word'; end if;
      run := ''; n := 0;
    end if;
  end loop;
  return null;
end $fa$;

-- 2. One trigger function for every field: refuse with a kind message the site shows, or blank the field, or fall back to "New family".
create or replace function private.filter_member_text() returns trigger
language plpgsql security definer set search_path = '' as $fb$
declare
  col text := tg_argv[0]; links boolean := tg_argv[1] = 'links'; mode text := tg_argv[2];
  val text := to_jsonb(new) ->> col; k text;
begin
  if tg_op = 'UPDATE' and val is not distinct from (to_jsonb(old) ->> col) then return new; end if;
  k := private.text_problem(val, links);
  if k is null then return new; end if;
  if mode = 'blank' then new := jsonb_populate_record(new, jsonb_build_object(col, null)); return new; end if;
  if mode = 'new family' then new := jsonb_populate_record(new, jsonb_build_object(col, 'New family')); return new; end if;
  raise exception using errcode = 'P0001', hint = 'fa_' || k, message = case k
    when 'link' then ${q(T.MSG.link)}
    else ${q(T.MSG.word)} end;
end $fb$;

revoke all on function private.text_problem(text, boolean) from public, anon, authenticated;
revoke all on function private.filter_member_text() from public, anon, authenticated;

-- 3. The triggers, and a count of existing rows that wouldn't pass now (left as they are).
do $fc$
declare c record; tn text; ev text; bad bigint;
begin
  for c in select * from (values
${FIELDS.map(f => "      (" + f.map(q).join(", ") + ")").join(",\n")}
    ) as v(tbl, col, links, mode, writes)
  loop
    if to_regclass('public.' || c.tbl) is null then raise notice 'skipped: public.% not in this project', c.tbl; continue; end if;
    tn := 'fa_text_' || c.col || case c.writes when 'insert' then '_new' else '' end;
    ev := case c.writes when 'insert' then 'insert' when 'update' then format('update of %I', c.col) else format('insert or update of %I', c.col) end;
    execute format('drop trigger if exists %I on public.%I', tn, c.tbl);
    execute format('create trigger %I before %s on public.%I for each row execute function private.filter_member_text(%L, %L, %L)',
                   tn, ev, c.tbl, c.col, c.links, c.mode);
    if c.writes <> 'update' then
      execute format('select count(*) from public.%I where private.text_problem(%I::text, %L) is not null', c.tbl, c.col, c.links = 'links') into bad;
      if bad > 0 then raise notice 'public.%.%: % existing row(s) would not pass now (left as they are)', c.tbl, c.col, bad; end if;
    end if;
  end loop;
end $fc$;

-- 4. Self-test: real names must pass, links and bad words must not. If any line fails, the whole update is undone.
do $fd$
declare t text; k text;
begin
  foreach t in array array[${L.PASS.map(q).join(", ")}]::text[] loop
    k := private.text_problem(t); if k is not null then raise exception 'self-test: % was refused (%)', t, k; end if;
  end loop;
  foreach t in array array[${L.LINKS.map(q).join(", ")}]::text[] loop
    k := private.text_problem(t); if k is distinct from 'link' then raise exception 'self-test: link % was not refused', t; end if;
  end loop;
  foreach t in array array[${L.WORDS.map(q).join(", ")}]::text[] loop
    k := private.text_problem(t); if k is distinct from 'word' then raise exception 'self-test: word test % was not refused', t; end if;
  end loop;
  if private.text_problem('see example.com', false) is not null then raise exception 'self-test: words-only mode refused a link'; end if;
  raise notice 'member text filter on: % names pass, % links and % words refused', ${L.PASS.length}, ${L.LINKS.length}, ${L.WORDS.length};
end $fd$;

commit;
`;
/* every block has its own tag ($fa$ … $fd$); a bare $$ anywhere broke this file once */
if (sql.includes("$$")) throw new Error("023 SQL contains $$: give each block its own $tag$ and keep $$ out of comments and test words");
const out = path.join(ROOT, "supabase", "023_content_filter.sql");
fs.writeFileSync(out, sql);
console.log("wrote " + out + " (" + sql.split("\n").length + " lines, rules " + R.print + ")");
